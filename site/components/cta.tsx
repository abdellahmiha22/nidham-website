import { FadeIn } from '@/components/ui/fade-in'

export default function CTA() {
    return (
        <section
            id="contact"
            className="relative py-28 overflow-hidden"
            style={{ background: 'transparent' }}
        >
            {/* Atmospheric glow */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse 60% 70% at 50% 50%, rgba(54,244,164,0.05) 0%, transparent 65%)',
                }}
            />

            <FadeIn>
            <div className="relative max-w-6xl mx-auto px-6 text-center">
                {/* Logo mark */}
                <div className="flex items-center justify-center gap-2.5 mb-8">
                    <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center"
                        style={{ background: '#36F4A4' }}
                    >
                        <span
                            className="text-black font-bold text-base"
                            style={{ fontFamily: 'var(--font-outfit)' }}
                        >
                            N
                        </span>
                    </div>
                    <span
                        style={{
                            fontFamily: 'var(--font-outfit)',
                            fontSize: '18px',
                            fontWeight: 500,
                            color: '#ffffff',
                        }}
                    >
                        Nidham
                    </span>
                </div>

                {/* Star rating */}
                <div className="flex items-center justify-center gap-1 mb-8">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <svg key={i} className="w-4 h-4" fill="#36F4A4" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                        </svg>
                    ))}
                    <span style={{ fontSize: '13px', color: '#9A9AA8', marginLeft: '6px', fontFamily: 'var(--font-dm-sans)' }}>
                        Trusted by clinics in Morocco
                    </span>
                </div>

                <div className="flex flex-col items-center gap-6 max-w-2xl mx-auto">
                    <h2
                        style={{
                            fontFamily: 'var(--font-outfit)',
                            fontWeight: 300,
                            fontSize: 'clamp(40px, 6vw, 64px)',
                            color: '#ffffff',
                            lineHeight: 1.1,
                            fontFeatureSettings: '"ss03"',
                        }}
                    >
                        Ready to boost your clinic&apos;s revenue?
                    </h2>

                    <p
                        className="max-w-lg"
                        style={{
                            fontSize: '18px',
                            color: '#C8C8D0',
                            lineHeight: 1.6,
                            fontFamily: 'var(--font-dm-sans)',
                        }}
                    >
                        Get a free 30-minute audit. We&apos;ll show you exactly where your clinic is leaking revenue and what Nidham would fix.
                    </p>

                    <div className="gi-wrap">
                        <div className="gi-layer gi-l1" />
                        <div className="gi-layer gi-l2" />
                        <div className="gi-layer gi-l4" />
                        <div className="gi-layer gi-l5" />
                        <a
                            href="https://wa.me/212600000000"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative z-[1] inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-medium transition-all duration-200"
                            style={{
                                background: '#36F4A4',
                                color: '#000000',
                                borderRadius: '9999px',
                                fontFamily: 'var(--font-outfit)',
                                fontWeight: 600,
                                fontSize: '15px',
                            }}
                        >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            Book Your Free Audit
                        </a>
                    </div>

                    <p style={{ fontSize: '13px', color: '#686875', fontFamily: 'var(--font-dm-sans)' }}>
                        No commitment. No sales pressure. Just a conversation.
                    </p>
                </div>
            </div>
            </FadeIn>
        </section>
    )
}

