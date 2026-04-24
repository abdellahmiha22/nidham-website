import { FadeIn } from '@/components/ui/fade-in'

/* ── Mini mockups for each AI tool ── */

const ChatbotMockup = () => (
    <div
        className="rounded-xl overflow-hidden"
        style={{ background: '#050d0e', border: '1px solid #1E2C31' }}
    >
        <div
            className="flex items-center gap-2 px-3 py-2"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
        >
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#36F4A4' }} />
            <span style={{ fontSize: '10px', color: '#36F4A4', fontFamily: 'var(--font-dm-sans)' }}>
                AI Chatbot — Active
            </span>
        </div>
        <div className="flex flex-col gap-2 p-3">
            <div
                className="self-start max-w-[75%] px-3 py-2 rounded-2xl rounded-tl-sm"
                style={{ background: 'rgba(255,255,255,0.06)' }}
            >
                <span style={{ fontSize: '11px', color: '#C8C8D0' }}>
                    Bonjour, je veux un RDV pour blanchiment
                </span>
            </div>
            <div
                className="self-end max-w-[78%] px-3 py-2 rounded-2xl rounded-tr-sm"
                style={{ background: 'rgba(54,244,164,0.1)', border: '1px solid rgba(54,244,164,0.18)' }}
            >
                <span style={{ fontSize: '11px', color: '#36F4A4' }}>
                    Bonjour! Quel jour vous convient le mieux? 🗓️
                </span>
            </div>
            <div
                className="self-start max-w-[55%] px-3 py-2 rounded-2xl rounded-tl-sm"
                style={{ background: 'rgba(255,255,255,0.06)' }}
            >
                <span style={{ fontSize: '11px', color: '#C8C8D0' }}>Samedi matin</span>
            </div>
            <div className="self-end flex items-center gap-1 pr-2">
                {[0, 0.15, 0.3].map((delay, i) => (
                    <div
                        key={i}
                        className="w-1.5 h-1.5 rounded-full animate-bounce"
                        style={{ background: '#36F4A4', animationDelay: `${delay}s` }}
                    />
                ))}
            </div>
        </div>
        <div
            className="px-3 py-1.5 text-center"
            style={{ borderTop: '1px solid rgba(54,244,164,0.06)', background: 'rgba(54,244,164,0.02)' }}
        >
            <span style={{ fontSize: '10px', color: 'rgba(54,244,164,0.5)' }}>
                Response time: 8 seconds
            </span>
        </div>
    </div>
)

const FollowUpMockup = () => (
    <div
        className="rounded-xl overflow-hidden"
        style={{ background: '#050d0e', border: '1px solid #1E2C31' }}
    >
        <div
            className="flex items-center gap-2 px-3 py-2"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
        >
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#36F4A4' }} />
            <span style={{ fontSize: '10px', color: '#36F4A4', fontFamily: 'var(--font-dm-sans)' }}>
                Follow-Up — Ahmed K.
            </span>
        </div>
        <div className="flex flex-col gap-1.5 p-3">
            {[
                { label: 'Initial reply', time: 'Instant', done: true },
                { label: 'Follow-up #1', time: '2 hours', done: true },
                { label: 'Follow-up #2', time: '1 day', done: true },
                { label: 'Follow-up #3', time: '3 days', done: false },
                { label: 'Follow-up #4', time: '7 days', done: false },
            ].map((step, i) => (
                <div key={i} className="flex items-center gap-2.5">
                    <div
                        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{
                            background: step.done ? 'rgba(54,244,164,0.12)' : 'rgba(255,255,255,0.04)',
                            border: `1px solid ${step.done ? 'rgba(54,244,164,0.35)' : '#1E2C31'}`,
                        }}
                    >
                        {step.done && (
                            <span style={{ fontSize: '9px', color: '#36F4A4' }}>✓</span>
                        )}
                    </div>
                    <span
                        style={{
                            fontSize: '11px',
                            color: step.done ? '#C8C8D0' : '#686875',
                            fontFamily: 'var(--font-dm-sans)',
                            flex: 1,
                        }}
                    >
                        {step.label}
                    </span>
                    <span style={{ fontSize: '10px', color: '#686875' }}>{step.time}</span>
                </div>
            ))}
        </div>
    </div>
)

const PipelineMockup = () => (
    <div
        className="rounded-xl overflow-hidden"
        style={{ background: '#050d0e', border: '1px solid #1E2C31' }}
    >
        <div
            className="flex items-center gap-2 px-3 py-2"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
        >
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#36F4A4' }} />
            <span style={{ fontSize: '10px', color: '#36F4A4', fontFamily: 'var(--font-dm-sans)' }}>
                CRM Pipeline — This Week
            </span>
        </div>
        <div className="flex flex-col gap-2 p-3">
            {[
                { stage: 'New Lead', count: 14, pct: '100%' },
                { stage: 'Contacted', count: 11, pct: '78%' },
                { stage: 'Qualified', count: 8, pct: '57%' },
                { stage: 'Booked', count: 6, pct: '43%' },
                { stage: 'Became Client', count: 5, pct: '36%' },
            ].map((row, i) => (
                <div key={i} className="flex items-center gap-2">
                    <span
                        style={{
                            fontSize: '10px',
                            color: '#9A9AA8',
                            width: '82px',
                            flexShrink: 0,
                            fontFamily: 'var(--font-dm-sans)',
                        }}
                    >
                        {row.stage}
                    </span>
                    <div
                        className="flex-1 h-1.5 rounded-full overflow-hidden"
                        style={{ background: 'rgba(255,255,255,0.04)' }}
                    >
                        <div
                            className="h-full rounded-full"
                            style={{
                                width: row.pct,
                                background: i === 0
                                    ? 'linear-gradient(to right, #36F4A4, rgba(54,244,164,0.5))'
                                    : 'linear-gradient(to right, rgba(54,244,164,0.7), rgba(54,244,164,0.25))',
                            }}
                        />
                    </div>
                    <span style={{ fontSize: '10px', color: '#9A9AA8', width: '18px', textAlign: 'right' }}>
                        {row.count}
                    </span>
                </div>
            ))}
        </div>
    </div>
)

const aiTools = [
    {
        tag: 'Conversion Engine',
        Mockup: ChatbotMockup,
        title: 'AI that captures patients instantly',
        desc: 'The moment a visitor arrives, our AI responds in their language — capturing name, phone, and intent within 60 seconds. No delay, no missed leads.',
    },
    {
        tag: 'Follow-Up Engine',
        Mockup: FollowUpMockup,
        title: 'Automated sequences that close',
        desc: '5-step WhatsApp + email sequences run automatically at 2h, 1d, 3d, and 7d. Most bookings happen on the 3rd or 4th touch — and yours will too.',
    },
    {
        tag: 'CRM Pipeline',
        Mockup: PipelineMockup,
        title: 'Full visibility from lead to patient',
        desc: 'An 8-stage visual pipeline tracks every lead. Booking reminders fire automatically. No-shows drop 40% in the first month. Every metric is visible.',
    },
]

export default function Features() {
    return (
        <section id="features" className="relative py-28 overflow-hidden">
            <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at top, rgba(16,38,32,0.3) 0%, transparent 70%)' }}
            />
            <div className="relative max-w-6xl mx-auto px-6">
                {/* Header */}
                <FadeIn>
                <div className="flex flex-col items-center text-center gap-5 mb-16">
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
                        AI Systems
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
                        AI tools that do the work<br />your team can&apos;t keep up with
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
                        Custom AI workflows built for the tools Moroccan clinics already use.
                    </p>
                </div>
                </FadeIn>

                {/* Tool cards */}
                <FadeIn delay={0.15}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {aiTools.map((tool, i) => {
                        const { Mockup } = tool
                        return (
                            <div
                                key={i}
                                className="flex flex-col rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
                                style={{ background: '#02090A', border: '1px solid #1E2C31' }}
                            >
                                {/* Top: tag + mockup */}
                                <div className="p-4 flex flex-col gap-3">
                                    <span
                                        className="self-start inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium"
                                        style={{
                                            background: 'rgba(54,244,164,0.08)',
                                            color: '#36F4A4',
                                            border: '1px solid rgba(54,244,164,0.15)',
                                            fontFamily: 'var(--font-outfit)',
                                            letterSpacing: '0.05em',
                                        }}
                                    >
                                        {tool.tag}
                                    </span>
                                    <Mockup />
                                </div>

                                {/* Bottom: title + desc */}
                                <div
                                    className="flex flex-col gap-2.5 p-5 pt-4 flex-1"
                                    style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
                                >
                                    <h3
                                        style={{
                                            fontFamily: 'var(--font-outfit)',
                                            fontWeight: 500,
                                            fontSize: '17px',
                                            color: '#ffffff',
                                            lineHeight: 1.3,
                                            letterSpacing: '0.15px',
                                        }}
                                    >
                                        {tool.title}
                                    </h3>
                                    <p
                                        style={{
                                            fontSize: '14px',
                                            color: '#9A9AA8',
                                            lineHeight: 1.65,
                                            fontFamily: 'var(--font-dm-sans)',
                                        }}
                                    >
                                        {tool.desc}
                                    </p>
                                </div>
                            </div>
                        )
                    })}
                </div>
                </FadeIn>
            </div>
        </section>
    )
}

