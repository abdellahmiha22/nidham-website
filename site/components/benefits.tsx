import { FadeIn } from '@/components/ui/fade-in'

const smallBenefits = [
    {
        icon: '⚡',
        title: 'Live in under 2 weeks',
        desc: 'From audit to active system in 10–14 days. No lengthy onboarding. No IT department required.',
    },
    {
        icon: '🔌',
        title: 'No new tools to learn',
        desc: 'Nidham runs on GHL, WhatsApp, and your existing calendar. Nothing new for your team to master.',
    },
    {
        icon: '📊',
        title: 'ROI visible within 30 days',
        desc: 'Booking rate, response time, and no-show improvements show up in your first monthly report.',
    },
    {
        icon: '🤝',
        title: 'No dev team required',
        desc: 'We handle everything — setup, testing, optimization, and support. You focus on patients.',
    },
]

const LeadCaptureMockup = () => (
    <div className="flex items-center gap-3 mt-5">
        {[
            { step: 'Visitor arrives', time: '0:00', done: true },
            { step: 'AI engages', time: '0:08', done: true },
            { step: 'Lead captured', time: '0:47', done: true },
        ].map((s, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                {i > 0 && (
                    <div
                        className="absolute"
                        style={{ left: `${i * 33}%`, top: '50%', width: '33%', height: '1px', background: 'rgba(54,244,164,0.3)', transform: 'translateY(-50%)' }}
                    />
                )}
                <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs"
                    style={{ background: 'rgba(54,244,164,0.12)', border: '1px solid rgba(54,244,164,0.3)', color: '#36F4A4' }}
                >
                    ✓
                </div>
                <span style={{ fontSize: '11px', color: '#36F4A4', fontWeight: 600, fontFamily: 'var(--font-outfit)' }}>
                    {s.time}
                </span>
                <span style={{ fontSize: '10px', color: '#9A9AA8', textAlign: 'center', fontFamily: 'var(--font-dm-sans)' }}>
                    {s.step}
                </span>
            </div>
        ))}
    </div>
)

const BookWhileAsleepMockup = () => (
    <div className="flex flex-col gap-2 mt-5">
        {[
            { time: '02:14 AM', event: 'Lead captured — Meryem A.', auto: true },
            { time: '02:15 AM', event: 'WhatsApp reply sent', auto: true },
            { time: '09:30 AM', event: 'Booking confirmed — Fri 10:00', auto: true },
        ].map((item, i) => (
            <div
                key={i}
                className="flex items-center gap-3 px-3 py-2 rounded-lg"
                style={{ background: 'rgba(54,244,164,0.04)', border: '1px solid rgba(54,244,164,0.08)' }}
            >
                <span style={{ fontSize: '10px', color: '#686875', fontFamily: 'var(--font-dm-sans)', width: '60px', flexShrink: 0 }}>
                    {item.time}
                </span>
                <span style={{ fontSize: '11px', color: '#C8C8D0', flex: 1 }}>{item.event}</span>
                <span
                    className="px-1.5 py-0.5 rounded-full"
                    style={{ fontSize: '9px', background: 'rgba(54,244,164,0.1)', color: '#36F4A4' }}
                >
                    Auto
                </span>
            </div>
        ))}
    </div>
)

export default function Benefits() {
    return (
        <section className="relative py-28 overflow-hidden">
            <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at top, rgba(6,26,28,0.5) 0%, transparent 70%)' }}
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
                        Live in weeks, not months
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
                        Clinics love our system.<br />You will too.
                    </h2>
                    <p
                        className="max-w-xl"
                        style={{
                            fontSize: '20px',
                            fontWeight: 500,
                            color: '#C8C8D0',
                            lineHeight: 1.40,
                            letterSpacing: '0.3px',
                            fontFamily: 'var(--font-outfit)',
                            fontFeatureSettings: '"ss03"',
                        }}
                    >
                        Built to run fully automatically — and actually get adopted by your team.
                    </p>
                </div>
                </FadeIn>

                {/* 2 large cards */}
                <FadeIn delay={0.15}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                    {/* Large card 1 */}
                    <div
                        className="relative flex flex-col p-7 rounded-2xl overflow-hidden"
                        style={{ background: '#02090A', border: '1px solid #1E2C31', minHeight: '260px' }}
                    >
                        <div
                            className="absolute top-0 right-0 w-48 h-48 pointer-events-none"
                            style={{
                                background: 'radial-gradient(ellipse at top right, rgba(54,244,164,0.06) 0%, transparent 70%)',
                            }}
                        />
                        <div className="flex flex-col gap-3">
                            <span
                                className="self-start px-2.5 py-1 rounded-full text-[11px] font-medium"
                                style={{
                                    background: 'rgba(54,244,164,0.08)',
                                    color: '#36F4A4',
                                    border: '1px solid rgba(54,244,164,0.15)',
                                    fontFamily: 'var(--font-outfit)',
                                }}
                            >
                                Lead Capture
                            </span>
                            <h3
                                style={{
                                    fontFamily: 'var(--font-outfit)',
                                    fontWeight: 400,
                                    fontSize: '22px',
                                    color: '#ffffff',
                                    lineHeight: 1.2,
                                    letterSpacing: '0.2px',
                                }}
                            >
                                From visitor to qualified lead in under 60 seconds
                            </h3>
                            <p
                                style={{
                                    fontSize: '14px',
                                    color: '#9A9AA8',
                                    lineHeight: 1.6,
                                    fontFamily: 'var(--font-dm-sans)',
                                }}
                            >
                                Our AI chatbot greets every visitor, captures their info, and logs them to CRM automatically — before they leave your page.
                            </p>
                        </div>
                        <LeadCaptureMockup />
                    </div>

                    {/* Large card 2 */}
                    <div
                        className="relative flex flex-col p-7 rounded-2xl overflow-hidden"
                        style={{ background: '#02090A', border: '1px solid #1E2C31', minHeight: '260px' }}
                    >
                        <div
                            className="absolute top-0 right-0 w-48 h-48 pointer-events-none"
                            style={{
                                background: 'radial-gradient(ellipse at top right, rgba(54,244,164,0.06) 0%, transparent 70%)',
                            }}
                        />
                        <div className="flex flex-col gap-3">
                            <span
                                className="self-start px-2.5 py-1 rounded-full text-[11px] font-medium"
                                style={{
                                    background: 'rgba(54,244,164,0.08)',
                                    color: '#36F4A4',
                                    border: '1px solid rgba(54,244,164,0.15)',
                                    fontFamily: 'var(--font-outfit)',
                                }}
                            >
                                Booking on Autopilot
                            </span>
                            <h3
                                style={{
                                    fontFamily: 'var(--font-outfit)',
                                    fontWeight: 400,
                                    fontSize: '22px',
                                    color: '#ffffff',
                                    lineHeight: 1.2,
                                    letterSpacing: '0.2px',
                                }}
                            >
                                Book patients while you sleep — measurable wins
                            </h3>
                            <p
                                style={{
                                    fontSize: '14px',
                                    color: '#9A9AA8',
                                    lineHeight: 1.6,
                                    fontFamily: 'var(--font-dm-sans)',
                                }}
                            >
                                The system runs 24/7 — capturing, following up, confirming. Appointments fill even when your team is off the clock.
                            </p>
                        </div>
                        <BookWhileAsleepMockup />
                    </div>
                </div>
                </FadeIn>

                {/* 4 small cards */}
                <FadeIn delay={0.25}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {smallBenefits.map((b, i) => (
                        <div
                            key={i}
                            className="flex flex-col gap-4 p-5 rounded-2xl"
                            style={{ background: '#02090A', border: '1px solid #1E2C31' }}
                        >
                            <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                                style={{ background: 'rgba(54,244,164,0.06)', border: '1px solid rgba(54,244,164,0.1)' }}
                            >
                                {b.icon}
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <h4
                                    style={{
                                        fontFamily: 'var(--font-outfit)',
                                        fontWeight: 500,
                                        fontSize: '15px',
                                        color: '#ffffff',
                                        lineHeight: 1.3,
                                    }}
                                >
                                    {b.title}
                                </h4>
                                <p
                                    style={{
                                        fontSize: '13px',
                                        color: '#9A9AA8',
                                        lineHeight: 1.55,
                                        fontFamily: 'var(--font-dm-sans)',
                                    }}
                                >
                                    {b.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
                </FadeIn>
            </div>
        </section>
    )
}

