import { describe, it, expect, beforeEach } from "vitest";
import { readSavedTheme } from "./use-theme";

describe("default theme", () => {
  beforeEach(() => localStorage.clear());

  it("starts in light mode when the visitor never chose a theme", () => {
    expect(readSavedTheme()).toBe("light");
  });

  it("ignores the old automatically-saved dark value", () => {
    localStorage.setItem("portai-theme", "dark");
    expect(readSavedTheme()).toBe("light");
  });

  it("keeps dark mode when the visitor picked it", () => {
    localStorage.setItem("portai-theme-choice", "dark");
    expect(readSavedTheme()).toBe("dark");
  });
});
