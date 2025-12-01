/* eslint-disable no-restricted-properties */
import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  shared: {
    NODE_ENV: z
      .enum(["development", "production", "test"])
      .default("development"),
  },
  server: {},
  client: {
    NEXT_PUBLIC_APP_ENV: z
      .enum(["development", "production", "staging"])
      .default("staging"),
    NEXT_PUBLIC_STRIPE_BUY_LINK_MONTHLY: z
      .string()
      .url()
      .default("https://buy.stripe.com/test_6oEcNO3U35RRarK7ss"),
    NEXT_PUBLIC_STRIPE_BUY_LINK_ANNUALLY: z
      .string()
      .url()
      .default("https://buy.stripe.com/test_cN28xycqzbcb8jCeUV"),
    NEXT_PUBLIC_STRIPE_BUY_LINK_AGENCY_MONTHLY: z
      .string()
      .url()
      .default("https://buy.stripe.com/test_00g0124Y77ZZgQ8aEH"),
    NEXT_PUBLIC_STRIPE_BUY_LINK_AGENCY_ANNUALLY: z
      .string()
      .url()
      .default("https://buy.stripe.com/test_5kAcNO0HR7ZZ43m002"),
  },
  experimental__runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,
    NEXT_PUBLIC_STRIPE_BUY_LINK_MONTHLY:
      process.env.NEXT_PUBLIC_STRIPE_BUY_LINK_MONTHLY,
    NEXT_PUBLIC_STRIPE_BUY_LINK_ANNUALLY:
      process.env.NEXT_PUBLIC_STRIPE_BUY_LINK_ANNUALLY,
    NEXT_PUBLIC_STRIPE_BUY_LINK_AGENCY_MONTHLY:
      process.env.NEXT_PUBLIC_STRIPE_BUY_LINK_AGENCY_MONTHLY,
    NEXT_PUBLIC_STRIPE_BUY_LINK_AGENCY_ANNUALLY:
      process.env.NEXT_PUBLIC_STRIPE_BUY_LINK_AGENCY_ANNUALLY,
  },
  skipValidation:
    !!process.env.CI || process.env.npm_lifecycle_event === "lint",
});
