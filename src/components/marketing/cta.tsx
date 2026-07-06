import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export function Cta() {
  return (
    <section className="border-t border-slate-100">
      <div className="container-page py-20 sm:py-24">
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-16 text-center sm:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40"
          >
            <div className="absolute left-1/4 top-0 h-64 w-64 rounded-full bg-brand-500 blur-3xl" />
            <div className="absolute right-1/4 bottom-0 h-64 w-64 rounded-full bg-violet-500 blur-3xl" />
          </div>
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to build your SaaS?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">
              Create an account and land in a fully working dashboard in under a
              minute. It&apos;s free to start.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/signup"
                className={buttonVariants({ size: "lg" })}
              >
                Get started free
              </Link>
              <Link
                href="/login"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className:
                    "border-white/30 bg-transparent text-white hover:bg-white/10",
                })}
              >
                Log in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
