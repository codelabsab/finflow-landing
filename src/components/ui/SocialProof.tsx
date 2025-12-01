import React from "react";

import { Badge } from "../Badge";

export default function SocialProof() {
  return (
    <section className="mx-auto mt-32 w-full max-w-6xl px-3">
      <div className="text-center">
        <div className="flex justify-center">
          <Badge>Varför välja Finflow</Badge>
        </div>
        <h2 className="mt-2 bg-gradient-to-br from-gray-900 to-gray-800 bg-clip-text py-2 text-center text-4xl font-bold tracking-tighter text-transparent dark:from-gray-50 dark:to-gray-300 sm:text-6xl md:text-6xl">
          Byggt för svenska företag
        </h2>
        <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-7 text-gray-600 dark:text-gray-400">
          Finflow är designat specifikt för svenska företag med integration mot
          Fortnox och Visma. Vi förstår svenska bokföringskrav och
          företagsstrukturer.
        </p>
      </div>
    </section>
  );
}
