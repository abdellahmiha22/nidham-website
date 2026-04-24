'use client';
import { cn } from '@/lib/utils';
import { useTheme } from 'next-themes';
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

type DottedSurfaceProps = Omit<React.ComponentProps<'div'>, 'ref'>;

// ── Shared constants (match the Three.js scene exactly) ──────────────────────
const SEP = 150, AMX = 40, AMY = 60;
// Camera sits at (0, 355, 1220) with default Three.js orientation (looks along -Z world)
const CAM_Y = 355, CAM_Z = 1220;
const FOV_DEG = 60;
const FOCAL = 1 / Math.tan((FOV_DEG * Math.PI / 180) / 2); // ≈ 1.732

// ── Perspective projection (matches Three.js camera exactly) ─────────────────
function project(
    wx: number, wy: number, wz: number,
    width: number, height: number,
): { sx: number; sy: number; depth: number } | null {
    const depth = CAM_Z - wz; // camera.z - world.z; positive = in front
    if (depth <= 0.1) return null;
    const ndcX = (wx / depth) * FOCAL / (width / height);
    const ndcY = ((wy - CAM_Y) / depth) * FOCAL;
    return {
        sx: (ndcX + 1) * width * 0.5,
        sy: (1 - ndcY) * height * 0.5,
        depth,
    };
}

// ── Path A: Three.js (real browsers with WebGL) ──────────────────────────────
function initThreeJS(container: HTMLDivElement, isDark: boolean): (() => void) | null {
    // Suppress Three.js's internal console.error — it fires via canvas event
    // listener *before* throwing, so try/catch alone doesn't silence it.
    const _origErr = console.error;
    console.error = () => {};
    let renderer: THREE.WebGLRenderer | null = null;
    try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch { /* WebGL unavailable */ } finally {
        console.error = _origErr;
    }
    if (!renderer) return null;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xffffff, 2000, 10000);

    const camera = new THREE.PerspectiveCamera(FOV_DEG, window.innerWidth / window.innerHeight, 1, 10000);
    camera.position.set(0, CAM_Y, CAM_Z);

    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(scene.fog.color, 0);
    container.appendChild(renderer.domElement);

    const positions: number[] = [];
    const colors: number[] = [];
    for (let ix = 0; ix < AMX; ix++) {
        for (let iy = 0; iy < AMY; iy++) {
            positions.push(ix * SEP - (AMX * SEP) / 2, 0, iy * SEP - (AMY * SEP) / 2);
            const c = isDark ? 200 : 0;
            colors.push(c, c, c);
        }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
        size: 8, vertexColors: true, transparent: true, opacity: 0.8, sizeAttenuation: true,
    });
    scene.add(new THREE.Points(geometry, material));

    let count = 0, animId = 0;

    const animate = () => {
        animId = requestAnimationFrame(animate);
        const pos = geometry.attributes.position.array as Float32Array;
        let i = 0;
        for (let ix = 0; ix < AMX; ix++) {
            for (let iy = 0; iy < AMY; iy++) {
                pos[i * 3 + 1] = Math.sin((ix + count) * 0.3) * 50 + Math.sin((iy + count) * 0.5) * 50;
                i++;
            }
        }
        geometry.attributes.position.needsUpdate = true;
        renderer!.render(scene, camera);
        count += 0.1;
    };

    const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer!.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', onResize);
    animate();

    return () => {
        window.removeEventListener('resize', onResize);
        cancelAnimationFrame(animId);
        scene.traverse((o) => {
            if (o instanceof THREE.Points) {
                o.geometry.dispose();
                (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
            }
        });
        renderer!.dispose();
        if (container.contains(renderer!.domElement)) container.removeChild(renderer!.domElement);
    };
}

// ── Path B: Canvas 2D fallback (VS Code / sandboxed / no WebGL) ──────────────
// Uses identical wave math + perspective projection + fog as the Three.js path.
function initCanvas2D(container: HTMLDivElement, isDark: boolean): () => void {
    const canvas = document.createElement('canvas');
    Object.assign(canvas.style, { position: 'absolute', inset: '0', width: '100%', height: '100%' });
    container.appendChild(canvas);
    const ctx = canvas.getContext('2d')!;

    let count = 0, animId = 0;

    const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const dotRGB = isDark ? '200,200,200' : '0,0,0';

    const animate = () => {
        animId = requestAnimationFrame(animate);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const w = canvas.width, h = canvas.height;

        for (let ix = 0; ix < AMX; ix++) {
            for (let iy = 0; iy < AMY; iy++) {
                const wx = ix * SEP - (AMX * SEP) / 2;
                const wy = Math.sin((ix + count) * 0.3) * 50 + Math.sin((iy + count) * 0.5) * 50;
                const wz = iy * SEP - (AMY * SEP) / 2;

                const p = project(wx, wy, wz, w, h);
                if (!p || p.sx < -50 || p.sx > w + 50 || p.sy < -50 || p.sy > h + 50) continue;

                // Fog: THREE.Fog(0xffffff, 2000, 10000) → fade toward transparent
                const fogFactor = Math.min(1, Math.max(0, (p.depth - 2000) / 8000));
                const alpha = 0.8 * (1 - fogFactor);
                if (alpha < 0.01) continue;

                // PointsMaterial size=8, sizeAttenuation=true
                // Three.js shader: gl_PointSize = size * 0.5 * focal * renderHeight / depth
                const radius = Math.max(0.4, (8 * 0.5 * FOCAL * h) / (2 * p.depth));

                ctx.beginPath();
                ctx.arc(p.sx, p.sy, radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${dotRGB},${alpha.toFixed(3)})`;
                ctx.fill();
            }
        }
        count += 0.1;
    };

    animate();

    return () => {
        window.removeEventListener('resize', resize);
        cancelAnimationFrame(animId);
        if (container.contains(canvas)) container.removeChild(canvas);
    };
}

// ── Component ────────────────────────────────────────────────────────────────
export function DottedSurface({ className, ...props }: DottedSurfaceProps) {
    const { theme } = useTheme();
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;
        const isDark = theme !== 'light';
        // Try Three.js first; fall back to Canvas 2D if WebGL is unavailable
        const cleanup = initThreeJS(containerRef.current, isDark)
            ?? initCanvas2D(containerRef.current, isDark);
        return cleanup;
    }, [theme]);

    return (
        <div
            ref={containerRef}
            className={cn('pointer-events-none fixed inset-0 -z-10', className)}
            {...props}
        />
    );
}
