import React from "react";

import { Badge } from "../Badge";
import ThemedImage from "./ThemedImage";

export default function Features() {
  return (
    <section
      aria-labelledby="features-title"
      className="mx-auto mt-44 w-full max-w-6xl px-3"
    >
      <div className="flex justify-center">
        <Badge>Ekonomiska rapporter</Badge>
      </div>
      <h2
        id="features-title"
        className="mt-2 bg-gradient-to-br from-gray-900 to-gray-800 bg-clip-text py-2 text-center text-4xl font-bold tracking-tighter text-transparent dark:from-gray-50 dark:to-gray-300 sm:text-6xl md:text-6xl"
      >
        Anpassningsbara rapporter som växer med ditt företag
      </h2>
      <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-7 text-gray-600 dark:text-gray-400">
        Skapa rapporter som passar just dina behov. Med våra flexibla verktyg
        kan du enkelt följa företagets utveckling och fatta välgrundade beslut
        baserade på tydliga ekonomiska insikter.
      </p>
      <dl className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg transition-all duration-300 hover:scale-[1.02] dark:border-gray-800 dark:bg-gray-900">
          <div className="p-4">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl">
              <ThemedImage
                lightSrc="/images/feature_balansrapport_light.webp"
                darkSrc="/images/feature_balansrapport_dark.webp"
                alt="Exempel på balansrapport"
                width={800}
                height={600}
                className="h-full w-full origin-[2%_2%] scale-150 rounded-xl object-cover object-left-top"
              />
            </div>
          </div>
          <div className="flex flex-col p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-100 p-3 dark:bg-blue-900">
                <svg
                  className="h-6 w-6 text-blue-700 dark:text-blue-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <dt className="text-xl font-semibold text-gray-900 dark:text-white">
                Balansrapport
              </dt>
            </div>
            <dd className="mt-4 text-base text-gray-600 dark:text-gray-400">
              Se företagets tillgångar och skulder i en tydlig översikt. Jämför
              enkelt mellan olika perioder för att följa utvecklingen.
            </dd>
          </div>
        </div>

        <div className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg transition-all duration-300 hover:scale-[1.02] dark:border-gray-800 dark:bg-gray-900">
          <div className="p-4">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl">
              <ThemedImage
                lightSrc="/images/feature_resultatrapport_light.webp"
                darkSrc="/images/feature_resultatrapport_dark.webp"
                alt="Exempel på balansrapport"
                width={800}
                height={600}
                className="h-full w-full origin-[2%_2%] scale-150 rounded-xl object-cover object-left-top"
              />
            </div>
          </div>
          <div className="flex flex-col p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-green-100 p-3 dark:bg-green-900">
                <svg
                  className="h-6 w-6 text-green-700 dark:text-green-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
                  />
                </svg>
              </div>
              <dt className="text-xl font-semibold text-gray-900 dark:text-white">
                Resultatrapport
              </dt>
            </div>
            <dd className="mt-4 text-base text-gray-600 dark:text-gray-400">
              Skapa egna nyckeltal och uttryck som passar din verksamhet.
              Analysera resultatet på djupet med kraftfulla men enkla verktyg.
            </dd>
          </div>
        </div>

        <div className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg transition-all duration-300 hover:scale-[1.02] dark:border-gray-800 dark:bg-gray-900">
          <div className="p-4">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl">
              <ThemedImage
                lightSrc="/images/feature_fakturarapport_light.webp"
                darkSrc="/images/feature_fakturarapport_dark.webp"
                alt="Exempel på balansrapport"
                width={800}
                height={600}
                className="h-full w-full origin-[2%_2%] scale-150 rounded-xl object-cover object-left-top"
              />
            </div>
          </div>
          <div className="flex flex-col p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-purple-100 p-3 dark:bg-purple-900">
                <svg
                  className="h-6 w-6 text-purple-700 dark:text-purple-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <dt className="text-xl font-semibold text-gray-900 dark:text-white">
                Fakturarapport
              </dt>
            </div>
            <dd className="mt-4 text-base text-gray-600 dark:text-gray-400">
              Se alla kundfakturor på ett ställe. Få översikt över utestående
              betalningar och förfallna fakturor.
            </dd>
          </div>
        </div>
      </dl>
    </section>
  );
}
