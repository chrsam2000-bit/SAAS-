"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Plan } from "@prisma/client";
import { PLAN_LIST, getPlan } from "@/lib/plans";
import { apiFetch, ApiError } from "@/lib/api-client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { FormError } from "@/components/auth/auth-shell";
import { cn } from "@/lib/cn";

export function BillingPanel({
  currentPlan,
  canManage,
  renewalLabel,
}: {
  currentPlan: Plan;
  canManage: boolean;
  renewalLabel: string | null;
}) {
  const router = useRouter();
  const [current, setCurrent] = useState<Plan>(currentPlan);
  const [busyPlan, setBusyPlan] = useState<Plan | null>(null);
  const [error, setError] = useState<string | null>(null);

  const activePlan = getPlan(current);

  async function changePlan(plan: Plan) {
    setError(null);
    setBusyPlan(plan);
    try {
      await apiFetch("/api/billing", {
        method: "POST",
        body: JSON.stringify({ plan }),
      });
      setCurrent(plan);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Could not change plan",
      );
    } finally {
      setBusyPlan(null);
    }
  }

  return (
    <div className="space-y-6">
      {/* Current plan summary */}
      <Card>
        <CardContent className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-semibold text-slate-900">
                {activePlan.name} plan
              </span>
              <Badge tone="brand">Current</Badge>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              ${activePlan.price}/month
              {renewalLabel && current !== "FREE"
                ? ` · Renews ${renewalLabel}`
                : ""}
            </p>
          </div>
        </CardContent>
      </Card>

      <FormError message={error} />

      {!canManage && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-700">
          Only organization owners and admins can change the plan.
        </p>
      )}

      {/* Plan options */}
      <div className="grid gap-4 lg:grid-cols-3">
        {PLAN_LIST.map((plan) => {
          const isCurrent = plan.id === current;
          const cheaper = plan.price < activePlan.price;
          return (
            <Card
              key={plan.id}
              className={cn(
                "flex flex-col",
                isCurrent && "border-brand-500 ring-1 ring-brand-500",
              )}
            >
              <CardContent className="flex flex-1 flex-col pt-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-slate-900">{plan.name}</h3>
                  {isCurrent && <Badge tone="brand">Current</Badge>}
                </div>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-slate-900">
                    ${plan.price}
                  </span>
                  <span className="text-sm text-slate-500">/mo</span>
                </div>
                <ul className="mt-4 flex-1 space-y-2 text-sm text-slate-600">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="mt-0.5 shrink-0 text-brand-600"
                      >
                        <path
                          d="M20 6 9 17l-5-5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className="mt-6"
                  variant={isCurrent ? "outline" : "primary"}
                  disabled={isCurrent || !canManage || busyPlan !== null}
                  onClick={() => changePlan(plan.id)}
                >
                  {isCurrent
                    ? "Current plan"
                    : busyPlan === plan.id
                      ? "Updating…"
                      : cheaper
                        ? `Switch to ${plan.name}`
                        : `Upgrade to ${plan.name}`}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <p className="text-center text-xs text-slate-400">
        This is a demo billing flow — plan changes take effect immediately
        without payment. Connect Stripe to charge real customers.
      </p>
    </div>
  );
}
