// Review is explicitly opt-in and is disabled in Vercel production.
export function campaignReviewEnabled() {
  return process.env.PT_CAMPAIGN_REVIEW === "1" && process.env.VERCEL_ENV !== "production";
}
