import { describe, it, expect } from "vitest";
import { slugify } from "@/lib/slug";

describe("slugify", () => {
  it("lowercases, trims and hyphenates non-alphanumeric runs", () => {
    expect(slugify("  Ada's Cool Team!  ")).toBe("ada-s-cool-team");
  });

  it("strips leading and trailing separators", () => {
    expect(slugify("--Hello World--")).toBe("hello-world");
  });

  it("caps the slug at 40 characters", () => {
    expect(slugify("a".repeat(60))).toHaveLength(40);
  });
});
