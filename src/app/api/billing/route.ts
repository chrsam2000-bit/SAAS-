import { prisma } from "@/lib/db";
import { requireOrgMember } from "@/lib/auth";
import { changePlanSchema } from "@/lib/validation";
import { handle, HttpError, ok, parseBody } from "@/lib/http";

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

/**
 * Change the organization's plan.
 *
 * NOTE: This is mock billing — it flips the plan directly without taking
 * payment. To take real money, create a Stripe Checkout session here and move
 * the plan change into the Stripe webhook handler.
 */
export const POST = handle(async (request) => {
  const { organization, role } = await requireOrgMember();
  if (role !== "OWNER" && role !== "ADMIN") {
    throw new HttpError("Only owners and admins can change the plan", 403);
  }

  const { plan } = await parseBody(request, changePlanSchema);
  const currentPeriodEnd = new Date(Date.now() + THIRTY_DAYS_MS);

  const subscription = await prisma.subscription.upsert({
    where: { organizationId: organization.id },
    update: { plan, status: "ACTIVE", currentPeriodEnd },
    create: { organizationId: organization.id, plan, currentPeriodEnd },
  });

  return ok({ subscription });
});
