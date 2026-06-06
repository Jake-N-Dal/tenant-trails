import { describe, it, expect } from "vitest";
import { validateEmail } from "../utils/validation";

describe("email validation", () => {
  it("valid email passes", () => {
    expect(validateEmail("a@b.com")).toBe(true);
  });
});