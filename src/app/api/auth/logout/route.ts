import { destroySession } from "@/lib/session";
import { handle, ok } from "@/lib/http";

export const POST = handle(async () => {
  await destroySession();
  return ok({ success: true });
});
