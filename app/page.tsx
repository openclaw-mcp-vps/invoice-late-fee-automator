export default function Page() {
  const faqs = [
    {
      q: "Which invoicing platforms do you support?",
      a: "We integrate with FreshBooks, Wave, and Zoho Invoice via their APIs, with more platforms coming soon."
    },
    {
      q: "How are late fees calculated?",
      a: "You set your own terms — flat fee, percentage, or daily rate. The automator applies them the moment an invoice crosses its due date."
    },
    {
      q: "Can I customize the late fee notice emails?",
      a: "Yes. You get a professional template out of the box, and you can edit the subject, body, and branding to match your business."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Invoice Automation
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Chasing Late Payments.<br />
          <span className="text-[#58a6ff]">Automate Your Late Fees.</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Connect your invoicing platform, set your terms once, and let the automator calculate fees, send professional notices, and track collections — hands-free.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start for $12/mo
        </a>
        <p className="mt-3 text-xs text-[#484f58]">No credit card required to try. Cancel anytime.</p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: "⚡", title: "Instant Detection", body: "Overdue invoices are flagged the moment they pass their due date." },
            { icon: "🧮", title: "Flexible Fee Rules", body: "Flat, percentage, or daily accrual — your terms, your rules." },
            { icon: "📬", title: "Auto Notices", body: "Branded late fee emails sent automatically so you never have to ask twice." }
          ].map(({ icon, title, body }) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{icon}</div>
              <h3 className="font-semibold text-white mb-1">{title}</h3>
              <p className="text-sm text-[#8b949e]">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$12<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-sm text-[#8b949e] mb-6">Everything you need to get paid on time</p>
          <ul className="text-sm text-left space-y-3 mb-8">
            {[
              "Unlimited invoices monitored",
              "Custom late fee rules",
              "Automated email notices",
              "Collection rate dashboard",
              "Multi-platform integrations",
              "Priority email support"
            ].map(item => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center pb-10 text-xs text-[#484f58]">
        © {new Date().getFullYear()} Invoice Late Fee Automator. Built for freelancers &amp; small businesses.
      </footer>
    </main>
  );
}
