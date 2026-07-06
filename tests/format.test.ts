import { describe, it, expect } from "vitest";
import { formatDate } from "@/lib/format";

describe("formatDate", () => {
  it("formats an ISO string deterministically in UTC", () => {
    expect(formatDate("2026-01-15T23:59:00.000Z")).toBe("Jan 15, 2026");
  });

  it("accepts a Date object", () => {
    expect(formatDate(new Date("2026-12-31T00:00:00.000Z"))).toBe(
      "Dec 31, 2026",
    );
  });
});
