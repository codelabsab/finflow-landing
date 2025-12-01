import Link from "next/link";

import { Button } from "~/components/ui/button";

import { WaitlistForm } from "~/components/ui/WaitlistForm";

import { IntegrationLogoCloud } from "~/components/ui/IntegrationLogoCloud";
import HeroImage from "./HeroImage";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto mt-20 flex min-h-screen w-full max-w-7xl flex-wrap items-center justify-center gap-8 px-4 sm:mt-20"
    >
      <div className="order-1 flex-1 p-4">
        {/* Hero content */}
        <div className="order-1 flex flex-col items-center text-center sm:flex-1 lg:items-start lg:text-left">
          <div>
            <h1
              id="hero-title"
              className="animate-slide-up-fade inline-block bg-gradient-to-br from-gray-900 to-gray-800 bg-clip-text p-2 text-4xl font-bold tracking-tighter text-transparent dark:from-gray-50 dark:to-gray-300 sm:text-6xl md:text-7xl"
              style={{ animationDuration: "700ms" }}
            >
              Automatisera din <br /> ekonomihantering
            </h1>
            <p
              className="animate-slide-up-fade mx-auto mt-6 max-w-2xl text-lg text-gray-700 dark:text-gray-400 lg:mx-0"
              style={{ animationDuration: "900ms" }}
            >
              Få betalt snabbare med automatiska SMS-påminnelser, skapa fakturor
              direkt från tidregistrering, och fatta smartare beslut med
              realtidsdata. Låt Finflow hantera det tråkiga så du kan fokusera
              på att växa ditt företag.
            </p>
          </div>
          <div
            className="animate-slide-up-fade mt-8 flex w-full flex-col justify-center gap-3 px-3 sm:flex-row lg:justify-start lg:px-0"
            style={{ animationDuration: "1100ms" }}
          >
            <WaitlistForm />

          </div>

          {/* Social Proof */}
          <div
            className="animate-slide-up-fade mt-12 flex flex-col items-center gap-4 text-sm text-gray-600 dark:text-gray-400 lg:items-start"
            style={{ animationDuration: "1300ms" }}
          >
            <p className="font-medium">Används av företag i Sverige</p>
            <div className="flex flex-col items-center gap-2 text-xs sm:flex-row sm:gap-6">
              <span>✓ Automatiska SMS-påminnelser</span>
              <span>✓ Direkt fakturering från tidregistrering</span>
              <span>✓ Realtidsdata</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Image with BorderBeam effect */}
      <div className="order-3 mt-12 flex-1 p-4 lg:order-2 lg:mt-0">
        <HeroImage />
      </div>

      {/* Hero Integrations Logo Cloud */}
      <div className="order-2 mb-auto flex w-full items-center justify-center p-4 lg:order-3">
        <IntegrationLogoCloud />
      </div>
    </section>
  );
}
