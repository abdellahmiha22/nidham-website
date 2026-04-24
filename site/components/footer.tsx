import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="relative py-16"
      style={{ background: "rgba(2,9,10,0.92)", backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)", borderTop: "1px solid rgba(30,44,49,0.6)" }}
    >
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: "#36F4A4" }}
              >
                <span
                  className="text-black font-bold text-sm"
                  style={{ fontFamily: "var(--font-outfit)" }}
                >
                  N
                </span>
              </div>
              <div className="flex flex-col leading-none">
                <span
                  className="text-white text-lg"
                  style={{ fontFamily: "var(--font-outfit)", fontWeight: 500 }}
                >
                  Nidham
                </span>
                <span
                  className="text-[8px] tracking-[0.18em]"
                  style={{ color: "#C8C8D0" }}
                >
                  نظام
                </span>
              </div>
            </div>
            <p
              className="max-w-xs"
              style={{
                fontSize: "14px",
                color: "#9A9AA8",
                lineHeight: 1.7,
                fontFamily: "var(--font-dm-sans)",
              }}
            >
              AI Revenue Systems for dental and aesthetic clinics. We install
              systems that turn visitors into booked patients — automatically.
            </p>
            <div className="flex items-center gap-1.5">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: "#36F4A4", display: "inline-block" }}
              />
              <span style={{ fontSize: "12px", color: "#C8C8D0" }}>
                Based in Morocco — Serving MENA
              </span>
            </div>
          </div>

          {/* System */}
          <div className="flex flex-col gap-4">
            <h4
              style={{
                fontSize: "12px",
                fontWeight: 600,
                color: "#ffffff",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                fontFamily: "var(--font-outfit)",
              }}
            >
              System
            </h4>
            <nav className="flex flex-col gap-2.5">
              {[
                { label: "How It Works", href: "#system" },
                { label: "Features", href: "#features" },
                { label: "Pricing", href: "#pricing" },
                { label: "Book a Demo", href: "#contact" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-sm transition-colors hover:text-white"
                  style={{ color: "#9A9AA8", fontFamily: "var(--font-dm-sans)" }}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h4
              style={{
                fontSize: "12px",
                fontWeight: 600,
                color: "#ffffff",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                fontFamily: "var(--font-outfit)",
              }}
            >
              Contact
            </h4>
            <div className="flex flex-col gap-2.5">
              <a
                href="mailto:hello@nidham.ma"
                className="text-sm transition-colors hover:text-white"
                style={{ color: "#9A9AA8", fontFamily: "var(--font-dm-sans)" }}
              >
                hello@nidham.ma
              </a>
              <a
                href="https://wa.me/212600000000"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm transition-colors hover:text-white"
                style={{ color: "#9A9AA8", fontFamily: "var(--font-dm-sans)" }}
              >
                WhatsApp
              </a>
              <span style={{ fontSize: "14px", color: "#686875" }}>
                Casablanca, Morocco
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: "1px solid #1E2C31" }}
        >
          <p style={{ fontSize: "13px", color: "#686875" }}>
            © 2024 Nidham — نظام. All rights reserved.
          </p>
          <p style={{ fontSize: "12px", color: "#1E2C31" }}>
            Built by Nidham — نظام
          </p>
        </div>
      </div>
    </footer>
  );
}

