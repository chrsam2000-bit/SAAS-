import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-[-10%] h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-brand-200 via-violet-200 to-transparent opacity-60 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <div className="container-page py-20 text-center sm:py-28">
        <div className="mx-auto max-w-3xl animate-fade-in-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            The open-source SaaS starter kit
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Ship your <span className="text-gradient">SaaS</span> in days,
            <br className="hidden sm:block" /> not months
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Authentication, multi-tenant organizations, subscription billing and
            a polished dashboard — all wired up and ready to extend. Stop
            rebuilding the same foundation and start on your actual product.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/signup" className={buttonVariants({ size: "lg" })}>
              Start building free
            </Link>
            <a
              href="#features"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              See what&apos;s included
            </a>
          </div>

          <p className="mt-4 text-sm text-slate-500">
            No credit card required · Free plan forever
          </p>
        </div>

        {/* Faux app preview */}
        <div className="mx-auto mt-16 max-w-4xl animate-fade-in-up [animation-delay:150ms]">
          <div className="rounded-2xl border border-slate-200 bg-white/70 p-2 shadow-2xl shadow-slate-900/10 backdrop-blur">
            <div className="rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center gap-1.5 border-b border-slate-100 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-3 text-xs text-slate-400">
                  app.launchpad.dev/dashboard
                </span>
              </div>
              <div className="grid grid-cols-3 gap-4 p-6 text-left">
                {[
                  { label: "Active projects", value: "12" },
                  { label: "Team members", value: "8" },
                  { label: "Plan", value: "Pro" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                  >
                    <p className="text-xs text-slate-500">{stat.label}</p>
                    <p className="mt-1 text-2xl font-semibold text-slate-900">
                      {stat.value}
                    </p>
                  </div>
                ))}
                <div className="col-span-3 mt-2 space-y-2">
                  {[80, 55, 35].map((w, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 rounded-lg border border-slate-100 p-3"
                    >
                      <span className="h-8 w-8 rounded-md bg-gradient-to-br from-brand-400 to-violet-400" />
                      <span
                        className="h-2 rounded bg-slate-200"
                        style={{ width: `${w}%` }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
