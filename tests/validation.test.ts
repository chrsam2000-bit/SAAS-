import { describe, it, expect } from "vitest";
import {
  signupSchema,
  loginSchema,
  createProjectSchema,
  changePlanSchema,
  changePasswordSchema,
} from "@/lib/validation";

describe("signupSchema", () => {
  it("accepts valid input and normalizes name and email", () => {
    const result = signupSchema.parse({
      name: "  Ada Lovelace  ",
      email: "ADA@Example.com ",
      password: "password123",
    });
    expect(result.name).toBe("Ada Lovelace");
    expect(result.email).toBe("ada@example.com");
  });

  it("rejects passwords shorter than 8 characters", () => {
    const result = signupSchema.safeParse({
      name: "Ada",
      email: "ada@example.com",
      password: "short",
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid emails", () => {
    const result = signupSchema.safeParse({
      name: "Ada",
      email: "not-an-email",
      password: "password123",
    });
    expect(result.success).toBe(false);
  });

  it("rejects an empty name", () => {
    const result = signupSchema.safeParse({
      name: "   ",
      email: "ada@example.com",
      password: "password123",
    });
    expect(result.success).toBe(false);
  });
});

describe("loginSchema", () => {
  it("requires a non-empty password", () => {
    expect(
      loginSchema.safeParse({ email: "a@b.com", password: "" }).success,
    ).toBe(false);
  });
});

describe("createProjectSchema", () => {
  it("defaults description to an empty string", () => {
    const result = createProjectSchema.parse({ name: "Website" });
    expect(result.description).toBe("");
  });

  it("rejects names over 120 characters", () => {
    const result = createProjectSchema.safeParse({ name: "x".repeat(121) });
    expect(result.success).toBe(false);
  });
});

describe("changePlanSchema", () => {
  it("accepts known plans", () => {
    expect(changePlanSchema.safeParse({ plan: "PRO" }).success).toBe(true);
  });

  it("rejects unknown plans", () => {
    expect(changePlanSchema.safeParse({ plan: "ENTERPRISE" }).success).toBe(
      false,
    );
  });
});

describe("changePasswordSchema", () => {
  it("requires the new password to be at least 8 characters", () => {
    expect(
      changePasswordSchema.safeParse({
        currentPassword: "old",
        newPassword: "short",
      }).success,
    ).toBe(false);
  });
});
