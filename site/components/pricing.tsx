import { FadeIn } from '@/components/ui/fade-in'

const plans = [
  {
    name: "Starter",
    subtitle: "For small clinics ready to capture leads",
    setup: "5,000 MAD",
    monthly: "1,500 MAD",
    cta: "Get Started",
    featured: false,
    features: [
      "High-converting landing page",
      "WhatsApp capture form",
      "Basic follow-up sequences (3 touches)",
      "Simple CRM pipeline",
      "Booking confirmation messages",
      "Monthly performance report",
    ],
  },
  {
    name: "Business OS",
    subtitle: "Full automation of patient acquisition",
    setup: "12,000 MAD",
    monthly: "3,500 MAD",
    cta: "Book a Demo",
    featured: true,
    features: [
      "Full website (multi-page)",
      "AI chatbot + WhatsApp integration",
      "5-step follow-up sequences",
      "Calendar booking + reminders",
      "8-stage CRM pipeline",
      "Review engine (Google redirect)",
      "No-show recovery sequences",
      "Weekly performance dashboard",
    ],
  },
  {
    name: "Enterprise",
    subtitle: "Multi-branch clinics & advanced AI",
    setup: "Custom",
    monthly: "Custom",
    cta: "Contact Us",
    featured: false,
    features: [
      "Multi-page website + sub-pages",
      "Advanced AI chatbot (RAG)",
      "Multi-branch CRM",
      "Ads integration & tracking",
      "Advanced analytics & reporting",
      "Priority support & SLA",
      "Dedicated account manager",
    ],
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative py-28"
      style={{ background: 'transparent' }}
    >
      <div className="max-w-[1280px] mx-auto px-8">
        {/* Header */}
        <FadeIn>
        <div className="flex flex-col items-center text-center gap-6 mb-16">
          <span
            className="text-xs font-medium tracking-[0.2em] uppercase"
            style={{ color: "#9A9AA8", letterSpacing: "0.18em" }}
          >
            Pricing
          </span>
          <h2
            style={{
              fontFamily: "var(--font-outfit)",
              fontWeight: 300,
              fontSize: "clamp(36px, 5vw, 60px)",
              color: "#ffffff",
              lineHeight: 1.08,
            }}
          >
            Choose your system
          </h2>
          <p
            className="max-w-md"
            style={{
              fontSize: "17px",
              color: "#C8C8D0",
              lineHeight: 1.6,
              fontFamily: "var(--font-dm-sans)",
            }}
          >
            Setup fee covers build &amp; configuration. Monthly retainer keeps
            the system running and optimized.
          </p>
        </div>
        </FadeIn>

        {/* Cards */}
        <FadeIn delay={0.15}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
          {plans.map((plan, i) => (
            <div
              key={i}
              className="relative flex flex-col gap-6 p-7 rounded-2xl transition-all duration-300"
              style={{
                background: plan.featured ? "#02090A" : "#02090A",
                border: plan.featured
                  ? "2px solid #36F4A4"
                  : "1px solid #1E2C31",
                borderRadius: "16px",
                boxShadow: plan.featured
                  ? "0 0 0 1px rgba(54,244,164,0.3), 0 0 48px rgba(54,244,164,0.08)"
                  : undefined,
              }}
            >
              {/* Featured badge */}
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span
                    className="text-xs font-semibold px-4 py-1.5 rounded-full"
                    style={{
                      background: "#36F4A4",
                      color: "#000000",
                      fontFamily: "var(--font-outfit)",
                      letterSpacing: "0.06em",
                    }}
                  >
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan name */}
              <div className="flex flex-col gap-1.5">
                <h3
                  style={{
                    fontFamily: "var(--font-outfit)",
                    fontWeight: 500,
                    fontSize: "22px",
                    color: "#ffffff",
                  }}
                >
                  {plan.name}
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    color: "#9A9AA8",
                    fontFamily: "var(--font-dm-sans)",
                    lineHeight: 1.5,
                  }}
                >
                  {plan.subtitle}
                </p>
              </div>

              {/* Price */}
              <div
                className="flex flex-col gap-1 py-5"
                style={{ borderTop: "1px solid #1E2C31", borderBottom: "1px solid #1E2C31" }}
              >
                <div className="flex items-baseline gap-2">
                  <span
                    style={{
                      fontFamily: "var(--font-outfit)",
                      fontWeight: 300,
                      fontSize: "36px",
                      color: "#ffffff",
                      lineHeight: 1,
                    }}
                  >
                    {plan.setup}
                  </span>
                  {plan.setup !== "Custom" && (
                    <span style={{ fontSize: "13px", color: "#9A9AA8" }}>setup</span>
                  )}
                </div>
                <p style={{ fontSize: "13px", color: "#C8C8D0" }}>
                  {plan.monthly !== "Custom" ? (
                    <>
                      + <strong style={{ color: "#ffffff" }}>{plan.monthly}</strong> / month
                    </>
                  ) : (
                    "Custom pricing"
                  )}
                </p>
              </div>

              {/* Features list */}
              <ul className="flex flex-col gap-3 flex-1">
                {plan.features.map((f, fi) => (
                  <li key={fi} className="flex items-start gap-3">
                    <svg
                      className="w-4 h-4 mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      style={{ color: "#36F4A4" }}
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span
                      style={{
                        fontSize: "13px",
                        color: "#C8C8D0",
                        fontFamily: "var(--font-dm-sans)",
                        lineHeight: 1.5,
                      }}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              {plan.featured ? (
                <div className="gi-wrap w-full">
                  <div className="gi-layer gi-l1" />
                  <div className="gi-layer gi-l2" />
                  <div className="gi-layer gi-l4" />
                  <div className="gi-layer gi-l5" />
                  <a
                    href="#contact"
                    className="relative z-[1] w-full text-center py-3.5 rounded-full text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#36F4A4]"
                    style={{
                      background: "#ffffff",
                      color: "#000000",
                      borderRadius: "9999px",
                      fontFamily: "var(--font-outfit)",
                      display: "block",
                    }}
                  >
                    {plan.cta}
                  </a>
                </div>
              ) : (
                <a
                  href="#contact"
                  className="w-full text-center py-3.5 rounded-full text-sm font-medium transition-all duration-200 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#36F4A4]"
                  style={{
                    background: "transparent",
                    color: "#ffffff",
                    border: "1px solid #686875",
                    borderRadius: "9999px",
                    fontFamily: "var(--font-outfit)",
                    display: "block",
                  }}
                >
                  {plan.cta}
                </a>
              )}
            </div>
          ))}
        </div>
        </FadeIn>

        {/* Footer note */}
        <p
          className="text-center mt-10"
          style={{
            fontSize: "13px",
            color: "#686875",
            fontFamily: "var(--font-dm-sans)",
          }}
        >
          All plans include onboarding, testing, and a 30-day optimization period. Prices in MAD.
        </p>
      </div>
    </section>
  );
}

