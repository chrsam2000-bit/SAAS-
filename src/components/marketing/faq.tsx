const faqs = [
  {
    q: "What's included in the starter kit?",
    a: "Email/password authentication, multi-tenant organizations with roles, subscription plans with enforced limits, a responsive dashboard with a full CRUD example, type-safe APIs and a CI pipeline.",
  },
  {
    q: "Which technologies does it use?",
    a: "Next.js (App Router) with TypeScript, Tailwind CSS for styling, and Prisma with SQLite for the database. Everything runs locally with zero external services.",
  },
  {
    q: "Is billing real?",
    a: "Billing ships in mock mode so you can develop without a payment provider — changing a plan updates the subscription directly. The code is structured so you can drop in Stripe Checkout and a webhook when you're ready to charge.",
  },
  {
    q: "Can I use a different database?",
    a: "Yes. SQLite is the default for a zero-config setup, but because it's all Prisma you can switch to Postgres or MySQL by changing the datasource and connection string.",
  },
  {
    q: "How do I make it my own?",
    a: "Rename the branding, swap the demo 'Project' model for your product's core entity, and extend the dashboard. The auth, tenancy and billing plumbing stays the same.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="border-t border-slate-100 bg-slate-50/60">
      <div className="container-page py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold text-brand-600">FAQ</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Frequently asked questions
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {faqs.map((faq) => (
            <details key={faq.q} className="group px-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-center justify-between py-5 text-left text-base font-medium text-slate-900">
                {faq.q}
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="shrink-0 text-slate-400 transition-transform group-open:rotate-180"
                >
                  <path
                    d="m6 9 6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </summary>
              <p className="pb-5 text-sm leading-relaxed text-slate-600">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
