const features = [
  {
    title: "Authentication built in",
    description:
      "Email + password sign-up and login with secure, revocable sessions and hashed credentials. No third-party lock-in.",
    icon: (
      <path
        d="M12 15v2m-6 4h12a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2Zm10-10V7a4 4 0 0 0-8 0v4h8Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Multi-tenant organizations",
    description:
      "Every account gets an organization with roles and memberships. All data is scoped to the tenant out of the box.",
    icon: (
      <path
        d="M17 20h5v-2a4 4 0 0 0-3-3.87M9 20H4v-2a4 4 0 0 1 3-3.87m10-3.13a4 4 0 1 0-5-5 4 4 0 0 0-5 5m5 5a4 4 0 0 0 4-4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Subscription billing",
    description:
      "Free, Pro and Business plans with per-plan limits enforced in the API. Mock billing today, drop in Stripe tomorrow.",
    icon: (
      <path
        d="M3 10h18M7 15h4m-8 3h18a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H3a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Polished dashboard",
    description:
      "A responsive dashboard shell with sidebar navigation, overview stats and a full CRUD example you can build on.",
    icon: (
      <path
        d="M4 5h6v6H4V5Zm10 0h6v4h-6V5ZM4 15h6v4H4v-4Zm10-2h6v6h-6v-6Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Type-safe from end to end",
    description:
      "TypeScript everywhere, Zod-validated API inputs and a Prisma schema as the single source of truth for your data.",
    icon: (
      <path
        d="m8 16-4-4 4-4m8 0 4 4-4 4M14 4l-4 16"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Production-ready DX",
    description:
      "ESLint, a typecheck script, Vitest tests and a GitHub Actions CI pipeline so you can ship with confidence.",
    icon: (
      <path
        d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
];

export function Features() {
  return (
    <section id="features" className="border-t border-slate-100 bg-slate-50/60">
      <div className="container-page py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold text-brand-600">
            Everything you need
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            The boring parts, already done
          </p>
          <p className="mt-4 text-lg text-slate-600">
            Focus your energy on the features that make your product unique. The
            foundation is handled.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  {feature.icon}
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
