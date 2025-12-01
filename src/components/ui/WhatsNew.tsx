import React from "react";

import { Badge } from "../Badge";

export default function WhatsNew() {
  return (
    <section
      aria-labelledby="whats-new-title"
      className="mx-auto mt-32 w-full max-w-6xl px-3"
    >
      <div className="flex justify-center">
        <Badge>Nya funktioner</Badge>
      </div>
      <h2
        id="whats-new-title"
        className="mt-2 bg-gradient-to-br from-gray-900 to-gray-800 bg-clip-text py-2 text-center text-4xl font-bold tracking-tighter text-transparent dark:from-gray-50 dark:to-gray-300 sm:text-6xl md:text-6xl"
      >
        Automatisera mer av din ekonomi
      </h2>
      <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-7 text-gray-600 dark:text-gray-400">
        Vi lägger kontinuerligt till nya funktioner för att göra din
        ekonomihantering ännu enklare. Här är de senaste förbättringarna som
        hjälper dig att spara tid och få bättre kontroll.
      </p>

      <div className="mt-16 grid gap-8 lg:grid-cols-3">
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-xl dark:border-gray-800 dark:bg-gray-900">
          <div className="mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900">
              <svg
                className="h-6 w-6 text-blue-600 dark:text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </div>
          </div>
          <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-gray-50">
            Automatiska SMS-påminnelser
          </h3>
          <p className="mb-4 text-gray-600 dark:text-gray-400">
            Få betalt snabbare med automatiska påminnelser som går ut året runt,
            helt automatiskt.
          </p>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
              Automatiska påminnelser som fungerar året runt
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
              Veckovis eller månadsvis frekvens
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
              Manuell utskick för specifika fakturor
            </li>
          </ul>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-xl dark:border-gray-800 dark:bg-gray-900">
          <div className="mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900">
              <svg
                className="h-6 w-6 text-green-600 dark:text-green-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
          </div>
          <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-gray-50">
            Direkt fakturering från tidregistrering
          </h3>
          <p className="mb-4 text-gray-600 dark:text-gray-400">
            Transformera dina registrerade timmar till professionella fakturor
            med några klick.
          </p>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
              Välj period och kund för automatisk fakturering
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
              Direkt integration med Fortnox
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
              Automatisk markering av fakturerade rader
            </li>
          </ul>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-xl dark:border-gray-800 dark:bg-gray-900">
          <div className="mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900">
              <svg
                className="h-6 w-6 text-purple-600 dark:text-purple-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            </div>
          </div>
          <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-gray-50">
            Förbättrad Fortnox-synkronisering
          </h3>
          <p className="mb-4 text-gray-600 dark:text-gray-400">
            Smidigare synkronisering med stöd för fler orsakskoder och bättre
            felhantering.
          </p>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
              Stöd för alla Fortnox orsakskoder
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
              Automatisk synkronisering vid godkännande
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
              Förbättrad felhantering och återhämtning
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
