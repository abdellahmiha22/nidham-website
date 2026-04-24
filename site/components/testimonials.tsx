import { FadeIn } from '@/components/ui/fade-in'

const testimonials = [
    {
        initial: 'K',
        name: 'Dr. Karim Benali',
        title: 'Owner, Clinique Sourire — Casablanca',
        quote:
            'Before Nidham, we were losing patients to competitors who responded faster. Now our AI replies in under a minute. Bookings are up 38% in 6 weeks.',
        before: '4h',
        after: '52s',
        metric: 'Response time',
    },
    {
        initial: 'S',
        name: 'Dr. Sara Moussaoui',
        title: 'Director, Aesthetic Center — Rabat',
        quote:
            'I was skeptical about AI for a premium clinic. But the system is elegant — patients never know it\'s automated. Our no-show rate dropped by 44% in the first month.',
        before: '22%',
        after: '12%',
        metric: 'No-show rate',
    },
    {
        initial: 'Y',
        name: 'Dr. Youssef El Fassi',
        title: 'Dental Surgeon — Marrakech',
        quote:
            'The 7-layer system sounds complex but we were live in 11 days. The CRM pipeline alone changed how we run the practice. We finally know where every patient is.',
        before: '3.8★',
        after: '4.7★',
        metric: 'Google rating',
    },
]

const StarIcon = () => (
    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
)

export default function Testimonials() {
    return (
        <section className="relative py-28 overflow-hidden">
            <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at top, rgba(16,38,32,0.35) 0%, transparent 70%)' }}
            />

            <div className="relative max-w-6xl mx-auto px-6">
                {/* Header */}
                <FadeIn>
                <div className="flex flex-col items-center text-center gap-5 mb-14">
                    <span
                        className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-medium"
                        style={{
                            background: 'rgba(54,244,164,0.08)',
                            color: '#36F4A4',
                            border: '1px solid rgba(54,244,164,0.18)',
                            fontFamily: 'var(--font-outfit)',
                            letterSpacing: '0.06em',
                        }}
                    >
                        Testimonials
                    </span>
                    <h2
                        style={{
                            fontFamily: 'var(--font-outfit)',
                            fontWeight: 300,
                            fontSize: 'clamp(36px, 5vw, 55px)',
                            color: '#ffffff',
                            lineHeight: 1.16,
                            fontFeatureSettings: '"ss03"',
                        }}
                    >
                        Hear it from our partners.
                    </h2>
                </div>
                </FadeIn>

                {/* Cards */}
                <FadeIn delay={0.15}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {testimonials.map((t, i) => (
                        <div
                            key={i}
                            className="flex flex-col gap-5 p-6 rounded-2xl"
                            style={{ background: '#02090A', border: '1px solid #1E2C31' }}
                        >
                            {/* Stars */}
                            <div className="flex items-center gap-0.5" style={{ color: '#36F4A4' }}>
                                {Array.from({ length: 5 }).map((_, si) => (
                                    <StarIcon key={si} />
                                ))}
                            </div>

                            {/* Quote */}
                            <p
                                style={{
                                    fontSize: '14px',
                                    color: '#C8C8D0',
                                    lineHeight: 1.65,
                                    fontFamily: 'var(--font-dm-sans)',
                                    flex: 1,
                                }}
                            >
                                &ldquo;{t.quote}&rdquo;
                            </p>

                            {/* Before/after metric */}
                            <div
                                className="flex items-center gap-3 py-3 px-3 rounded-xl"
                                style={{ background: 'rgba(54,244,164,0.04)', border: '1px solid rgba(54,244,164,0.08)' }}
                            >
                                <div className="flex flex-col items-center flex-1">
                                    <span style={{ fontSize: '18px', fontWeight: 200, color: '#9A9AA8', fontFamily: 'var(--font-outfit)' }}>
                                        {t.before}
                                    </span>
                                    <span style={{ fontSize: '10px', color: '#686875', fontFamily: 'var(--font-dm-sans)' }}>Before</span>
                                </div>
                                <div className="flex flex-col items-center">
                                    <span style={{ fontSize: '11px', color: '#36F4A4' }}>→</span>
                                    <span style={{ fontSize: '9px', color: '#686875', fontFamily: 'var(--font-dm-sans)', marginTop: '2px' }}>
                                        {t.metric}
                                    </span>
                                </div>
                                <div className="flex flex-col items-center flex-1">
                                    <span style={{ fontSize: '18px', fontWeight: 500, color: '#36F4A4', fontFamily: 'var(--font-outfit)' }}>
                                        {t.after}
                                    </span>
                                    <span style={{ fontSize: '10px', color: '#36F4A4', fontFamily: 'var(--font-dm-sans)' }}>After</span>
                                </div>
                            </div>

                            {/* Avatar + name */}
                            <div className="flex items-center gap-3">
                                <div
                                    className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0"
                                    style={{ background: 'rgba(54,244,164,0.1)', color: '#36F4A4', fontFamily: 'var(--font-outfit)' }}
                                >
                                    {t.initial}
                                </div>
                                <div>
                                    <p style={{ fontSize: '13px', fontWeight: 500, color: '#ffffff', fontFamily: 'var(--font-outfit)' }}>
                                        {t.name}
                                    </p>
                                    <p style={{ fontSize: '11px', color: '#9A9AA8', fontFamily: 'var(--font-dm-sans)' }}>
                                        {t.title}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                </FadeIn>
            </div>
        </section>
    )
}

