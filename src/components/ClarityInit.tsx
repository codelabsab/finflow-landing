"use client";

import { useEffect } from "react";
import Clarity from "@microsoft/clarity";

import logger from "~/lib/logger";

import { env } from "~/env";

const CLARITY_PROJECT_ID = "su2yvmoi61";

export function ClarityInit() {
  useEffect(() => {
    if (env.NEXT_PUBLIC_APP_ENV === "production") {
      try {
        Clarity.init(CLARITY_PROJECT_ID);
      } catch {
        logger.error("Clarity failed to initialize");
      }
    }
  }, []);

  return null;
}
