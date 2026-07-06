import { describe, it, expect } from "vitest";
import { PLAN_LIST, getPlan } from "@/lib/plans";

describe("plans", () => {
  it("lists three plans in ascending price order", () => {
    expect(PLAN_LIST.map((p) => p.id)).toEqual(["FREE", "PRO", "BUSINESS"]);
    const prices = PLAN_LIST.map((p) => p.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  it("marks exactly one plan as featured", () => {
    expect(PLAN_LIST.filter((p) => p.featured)).toHaveLength(1);
  });

  it("enforces a project limit on FREE and unlimited on BUSINESS", () => {
    expect(getPlan("FREE").projectLimit).toBe(3);
    expect(getPlan("BUSINESS").projectLimit).toBeNull();
  });

  it("resolves a plan definition by id", () => {
    expect(getPlan("PRO").name).toBe("Pro");
  });
});
