/** Presentation flags from the server-validated subscription, never a role lookup. */
export function canSubscribeToPro(isPro: boolean, isTrialPro: boolean): boolean {
  return !isPro || isTrialPro;
}

export function subscriptionAccess(paidTier: "free" | "pro", subscriptionId: string | null, trialActive: boolean) {
  const isAdmin = paidTier === "pro" && subscriptionId === "admin_override";
  const isPro = paidTier === "pro" || trialActive;
  return {
    isAdmin,
    isPro,
    isPaying: paidTier === "pro" && !!subscriptionId && !isAdmin,
    isTrialPro: trialActive && paidTier === "free",
    canStartTrial: !isPro,
  };
}