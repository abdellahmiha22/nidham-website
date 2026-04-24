const beforePoints = [
    'Leads wait 4–8 hours for a reply',
    'No follow-up — leads are lost forever',
    'No-shows destroy scheduling efficiency',
    'Bad reviews go unanswered publicly',
]

const afterPoints = [
    'AI responds in under 60 seconds, 24/7',
    '5-step automated WhatsApp follow-up sequence',
    'Reminders cut no-shows by 40%',
    'Review engine protects your Google rating',
]

const BeforeMockup = () => (
    <div
        className="rounded-xl overflow-hidden"
        style={{ background: '#080808', border: '1px solid rgba(255,68,68,0.12)' }}
    >
        <div
            className="flex items-center gap-2 px-3 py-2.5"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
        >
            <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full" style={{ background: 'rgba(255,68,68,0.5)' }} />
                <div className="w-2 h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.1)' }} />
                <div className="w-2 h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.1)' }} />
            </div>
            <span style={{ fontSize: '11px', color: '#686875', fontFamily: 'var(--font-dm-sans)', flex: 1, textAlign: 'center' }}>
                WhatsApp — Inbox
            </span>
        </div>
        <div className="p-3 flex flex-col gap-1.5">
            {[
                { name: 'Fatima B.', msg: 'Bonjour, je veux prendre un RDV...', time: '09:14', unread: 3 },
                { name: 'Youssef M.', msg: 'Quels sont vos tarifs pour les facettes?', time: '11:32', unread: 2 },
                { name: 'Sara K.', msg: 'Est-ce que vous avez de la dispo?', time: '14:07', unread: 1 },
            ].map((m, i) => (
                <div
                    key={i}
                    className="flex items-center gap-2.5 py-2 px-2 rounded-lg"
                    style={{ background: 'rgba(255,255,255,0.03)' }}
                >
                    <div
                        className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium"
                        style={{ background: '#1E2C31', color: '#9A9AA8', fontFamily: 'var(--font-outfit)' }}
                    >
                        {m.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                            <span style={{ fontSize: '11px', color: '#C8C8D0', fontWeight: 500 }}>{m.name}</span>
                            <span style={{ fontSize: '10px', color: '#686875' }}>{m.time}</span>
                        </div>
                        <p style={{ fontSize: '10px', color: '#686875', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {m.msg}
                        </p>
                    </div>
                    <div
                        className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: 'rgba(255,68,68,0.7)', fontSize: '9px', color: '#fff', fontWeight: 600 }}
                    >
                        {m.unread}
                    </div>
                </div>
            ))}
        </div>
        <div
            className="px-3 py-2 text-center"
            style={{ borderTop: '1px solid rgba(255,68,68,0.08)', background: 'rgba(255,68,68,0.04)' }}
        >
            <span style={{ fontSize: '10px', color: 'rgba(255,68,68,0.7)', fontFamily: 'var(--font-dm-sans)' }}>
                6 messages unanswered — avg. 4h 53min delay
            </span>
        </div>
    </div>
)

const AfterMockup = () => (
    <div
        className="rounded-xl overflow-hidden"
        style={{ background: '#080808', border: '1px solid rgba(54,244,164,0.15)' }}
    >
        <div
            className="flex items-center gap-2 px-3 py-2.5"
            style={{ borderBottom: '1px solid rgba(54,244,164,0.08)' }}
        >
            <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full" style={{ background: '#36F4A4' }} />
                <div className="w-2 h-2 rounded-full" style={{ background: 'rgba(54,244,164,0.3)' }} />
                <div className="w-2 h-2 rounded-full" style={{ background: 'rgba(54,244,164,0.15)' }} />
            </div>
            <span style={{ fontSize: '11px', color: '#36F4A4', fontFamily: 'var(--font-dm-sans)', flex: 1, textAlign: 'center' }}>
                Nidham — Live System
            </span>
        </div>
        <div className="p-3 flex flex-col gap-1.5">
            {[
                { event: 'Lead captured — Fatima B.', detail: 'Response in 47s', green: true },
                { event: 'Follow-up #1 sent — Youssef M.', detail: '2h sequence', green: true },
                { event: 'Booking confirmed — Sara K.', detail: 'Sat 10:00', green: true },
                { event: 'Review requested — Hassan R.', detail: 'Google redirect', green: true },
            ].map((item, i) => (
                <div
                    key={i}
                    className="flex items-center gap-2.5 py-2 px-2 rounded-lg"
                    style={{ background: 'rgba(54,244,164,0.04)' }}
                >
                    <div
                        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: 'rgba(54,244,164,0.15)', border: '1px solid rgba(54,244,164,0.3)' }}
                    >
                        <span style={{ fontSize: '9px', color: '#36F4A4' }}>✓</span>
                    </div>
                    <div className="flex-1 min-w-0">
                        <p style={{ fontSize: '11px', color: '#C8C8D0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {item.event}
                        </p>
                    </div>
                    <span
                        className="flex-shrink-0 px-2 py-0.5 rounded-full text-[10px]"
                        style={{ background: 'rgba(54,244,164,0.08)', color: '#36F4A4' }}
                    >
                        {item.detail}
                    </span>
                </div>
            ))}
        </div>
        <div
            className="px-3 py-2 text-center"
            style={{ borderTop: '1px solid rgba(54,244,164,0.08)', background: 'rgba(54,244,164,0.03)' }}
        >
            <span style={{ fontSize: '10px', color: 'rgba(54,244,164,0.7)', fontFamily: 'var(--font-dm-sans)' }}>
                All leads handled — avg. response 52 seconds
            </span>
        </div>
    </div>
)

import { FadeIn } from '@/components/ui/fade-in'

export default function Problem() {
    return (
        <section id="problem" className="relative py-28 overflow-hidden">
            <div className="max-w-6xl mx-auto px-6">
                {/* Section header */}
                <FadeIn>
                <div className="flex flex-col items-center text-center gap-5 mb-16">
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
                        Old systems slow your clinic down.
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
                        We automate the recovery — so your team doesn&apos;t have to think about it.
                    </p>
                </div>
                </FadeIn>

                {/* Before / After cards */}
                <FadeIn delay={0.15}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Before */}
                    <div
                        className="flex flex-col gap-5 p-6 rounded-2xl"
                        style={{ background: '#02090A', border: '1px solid rgba(255,68,68,0.12)' }}
                    >
                        <div className="flex items-center gap-2.5">
                            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: 'rgba(255,68,68,0.8)' }} />
                            <span
                                style={{
                                    fontSize: '13px',
                                    fontWeight: 500,
                                    color: '#C8C8D0',
                                    fontFamily: 'var(--font-outfit)',
                                    letterSpacing: '0.02em',
                                }}
                            >
                                Manual, slow, error-prone
                            </span>
                        </div>

                        <BeforeMockup />

                        <ul className="flex flex-col gap-3">
                            {beforePoints.map((p, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <span
                                        style={{
                                            color: 'rgba(255,68,68,0.8)',
                                            fontSize: '14px',
                                            lineHeight: 1.5,
                                            flexShrink: 0,
                                        }}
                                    >
                                        ✕
                                    </span>
                                    <span
                                        style={{
                                            fontSize: '14px',
                                            color: '#9A9AA8',
                                            fontFamily: 'var(--font-dm-sans)',
                                            lineHeight: 1.5,
                                        }}
                                    >
                                        {p}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* After */}
                    <div
                        className="flex flex-col gap-5 p-6 rounded-2xl"
                        style={{ background: '#02090A', border: '1px solid rgba(54,244,164,0.18)' }}
                    >
                        <div className="flex items-center gap-2.5">
                            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: '#36F4A4' }} />
                            <span
                                style={{
                                    fontSize: '13px',
                                    fontWeight: 500,
                                    color: '#36F4A4',
                                    fontFamily: 'var(--font-outfit)',
                                    letterSpacing: '0.02em',
                                }}
                            >
                                Automated, fast, patient-friendly
                            </span>
                        </div>

                        <AfterMockup />

                        <ul className="flex flex-col gap-3">
                            {afterPoints.map((p, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <span
                                        style={{
                                            color: '#36F4A4',
                                            fontSize: '14px',
                                            lineHeight: 1.5,
                                            flexShrink: 0,
                                        }}
                                    >
                                        ✓
                                    </span>
                                    <span
                                        style={{
                                            fontSize: '14px',
                                            color: '#C8C8D0',
                                            fontFamily: 'var(--font-dm-sans)',
                                            lineHeight: 1.5,
                                        }}
                                    >
                                        {p}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                </FadeIn>
            </div>
        </section>
    )
}

