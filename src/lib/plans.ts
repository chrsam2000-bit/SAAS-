import type { Plan } from "@prisma/client";

export interface PlanDefinition {
  id: Plan;
  name: string;
  /** Price in USD per month. */
  price: number;
  tagline: string;
  /** Soft limit on active projects; null means unlimited. */
  projectLimit: number | null;
  features: string[];
  /** Highlighted as the recommended plan on the pricing page. */
  featured?: boolean;
}

export const PLANS: Record<Plan, PlanDefinition> = {
  FREE: {
    id: "FREE",
    name: "Free",
    price: 0,
    tagline: "For side projects and trying things out.",
    projectLimit: 3,
    features: [
      "Up to 3 projects",
      "1 team member",
      "Community support",
      "Core dashboard",
    ],
  },
  PRO: {
    id: "PRO",
    name: "Pro",
    price: 29,
    tagline: "For growing teams that need more room.",
    projectLimit: 50,
    featured: true,
    features: [
      "Up to 50 projects",
      "Unlimited team members",
      "Priority email support",
      "Advanced analytics",
      "API access",
    ],
  },
  BUSINESS: {
    id: "BUSINESS",
    name: "Business",
    price: 99,
    tagline: "For scaling companies with advanced needs.",
    projectLimit: null,
    features: [
      "Unlimited projects",
      "Unlimited team members",
      "SSO & audit logs",
      "Dedicated support",
      "99.9% uptime SLA",
    ],
  },
};

/** Plans in display order, cheapest first. */
export const PLAN_LIST: PlanDefinition[] = [
  PLANS.FREE,
  PLANS.PRO,
  PLANS.BUSINESS,
];

export function getPlan(plan: Plan): PlanDefinition {
  return PLANS[plan];
}
