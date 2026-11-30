import { describe, expect, it } from "vitest";
import { subscriptionAccess, canSubscribeToPro } from "./subscriptionAccess";

describe("permanent admin Pro presentation", () => {
  it("allows subscribing during an active Pro trial", () => {
    expect(canSubscribeToPro(true, true)).toBe(true);
    expect(canSubscribeToPro(true, false)).toBe(false);
    expect(canSubscribeToPro(false, false)).toBe(true);
  });
  it("admin access stays Pro without billing or trial offers", () => {
    expect(subscriptionAccess("pro", "admin_override", false)).toEqual({ isAdmin: true, isPro: true, isPaying: false, isTrialPro: false, canStartTrial: false });
  });
  it("a free account can start a trial", () => {
    expect(subscriptionAccess("free", null, false).canStartTrial).toBe(true);
  });
  it("a trial is Pro access, not a paid subscription", () => {
    expect(subscriptionAccess("free", null, true)).toEqual({ isAdmin: false, isPro: true, isPaying: false, isTrialPro: true, canStartTrial: false });
  });
  it("a Stripe subscription is paid Pro, not admin", () => {
    expect(subscriptionAccess("pro", "sub_example", false).isPaying).toBe(true);
    expect(subscriptionAccess("pro", "sub_example", false).isAdmin).toBe(false);
  });
});