import { FadeIn } from '@/components/ui/fade-in'

const stats = [
    { value: '34', suffix: '%', label: 'More bookings', sub: 'Average in the first month' },
    { value: '52', suffix: 's', label: 'Avg. response time', sub: 'vs. 4–8 hours manually' },
    { value: '5', suffix: '×', label: 'Follow-up touches', sub: 'Per lead, fully automated' },
]

export default function Stats() {
    return (
        <section className="relative py-24 overflow-hidden">
            <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at top, rgba(16,38,32,0.25) 0%, transparent 70%)' }}
            />
            <div className="relative max-w-4xl mx-auto px-6">
                <FadeIn>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ background: '#1E2C31' }}>
                    {stats.map((s, i) => (
                        <div
                            key={i}
                            className="flex flex-col items-center text-center gap-2 py-14 px-8"
                            style={{
                                background: 'rgba(2,9,10,0.82)',
                                backdropFilter: 'blur(16px)',
                                WebkitBackdropFilter: 'blur(16px)',
                            }}
                        >
                            <div
                                className="flex items-start justify-center"
                                style={{ fontFamily: 'var(--font-outfit)' }}
                            >
                                <span
                                    style={{
                                        fontWeight: 200,
                                        fontSize: 'clamp(56px, 8vw, 88px)',
                                        color: '#ffffff',
                                        lineHeight: 1,
                                    }}
                                >
                                    {s.value}
                                </span>
                                <span
                                    style={{
                                        fontWeight: 300,
                                        fontSize: 'clamp(28px, 4vw, 44px)',
                                        color: '#36F4A4',
                                        lineHeight: 1,
                                        paddingTop: '8px',
                                    }}
                                >
                                    {s.suffix}
                                </span>
                            </div>
                            <p
                                style={{
                                    fontFamily: 'var(--font-outfit)',
                                    fontSize: '16px',
                                    fontWeight: 500,
                                    color: '#ffffff',
                                    letterSpacing: '0.02em',
                                }}
                            >
                                {s.label}
                            </p>
                            <p
                                style={{
                                    fontSize: '13px',
                                    color: '#9A9AA8',
                                    fontFamily: 'var(--font-dm-sans)',
                                }}
                            >
                                {s.sub}
                            </p>
                        </div>
                    ))}
                </div>
                </FadeIn>
            </div>
        </section>
    )
}

