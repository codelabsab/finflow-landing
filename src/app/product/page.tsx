"use client";

import Link from "next/link";
import { RiLinksLine } from "@remixicon/react";

import { Button } from "~/components/ui/button";

import { Badge } from "~/components/Badge";
import Cta from "~/components/ui/Cta";
import { IntegrationLogoCloud } from "~/components/ui/IntegrationLogoCloud";
import ThemedImage from "~/components/ui/ThemedImage";

const FeatureItem = ({
  title,
  content,
}: {
  title: string;
  content: string;
}) => {
  return (
    <div className="flex flex-col gap-2 rounded-lg border p-4 shadow-md">
      <div className="flex items-center gap-4 text-lg font-bold text-text-primary">
        <span className="flex h-8 w-8 items-center justify-center rounded border shadow">
          <span className="inline-block h-4 w-4 rounded-full bg-brand-primary" />
        </span>
        {title}
      </div>
      <div className="text-text-secondary">{content}</div>
    </div>
  );
};

const FeatureCard = ({
  items,
  image,
  layout = "left",
}: {
  items: {
    title: string;
    content: string;
  }[];
  image?: {
    lightSrc: string;
    darkSrc: string;
    altText: string;
  };
  layout?: "left" | "right";
}) => {
  return (
    <div
      className={`mt-16 flex gap-16 ${layout === "right" ? "flex-row-reverse" : "flex-row"}`}
    >
      <div className="lg:min-w-xl flex flex-col gap-4 text-left lg:min-w-96">
        {items.map((item, index) => (
          <FeatureItem key={index} title={item.title} content={item.content} />
        ))}
      </div>

      <div className="hidden lg:block">
        <ThemedImage
          lightSrc={image?.lightSrc ?? "/images/integration_bank_light.webp"}
          darkSrc={image?.darkSrc ?? "/images/integration_bank_dark.webp"}
          alt={image?.altText ?? "A preview of the Finflow dashboard"}
          width={2400}
          height={1600}
          className="w-full max-w-full overflow-hidden rounded-xl shadow-2xl dark:shadow-indigo-600/10"
        />
      </div>
    </div>
  );
};

const FeatureSection = ({
  id,
  badgeText,
  header,
  body,
  items,
  image,
  layout = "left",
}: {
  id?: string;
  badgeText: string;
  header: string;
  body: string;
  items?: {
    title: string;
    content: string;
  }[];
  image?: {
    lightSrc: string;
    darkSrc: string;
    altText: string;
  };
  layout?: "left" | "right";
}) => {
  return (
    <section
      id={id}
      className="mt-24 flex scroll-mt-32 flex-col items-center gap-4 px-3 text-center"
    >
      <div className="flex items-center gap-2">
        {id ? (
          <Link
            href={`#${id}`}
            aria-label={`Länk till avsnittet ${badgeText}`}
            className="inline-block"
          >
            <Badge>{badgeText}</Badge>
          </Link>
        ) : (
          <Badge>{badgeText}</Badge>
        )}
        {id ? (
          <Link
            href={`#${id}`}
            aria-label="Kopiera länk till avsnitt"
            className="rounded p-1 text-indigo-600/70 transition-colors hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-300/80 dark:hover:text-indigo-200"
          >
            <RiLinksLine className="h-4 w-4" aria-hidden />
          </Link>
        ) : null}
      </div>

      <h2
        id={id ? id + "-title" : undefined}
        className="300 mt-2 py-2 text-2xl font-bold tracking-tighter sm:text-6xl md:text-6xl"
      >
        {header}
      </h2>

      <p className="mt-6 text-lg text-gray-700 dark:text-gray-400">{body}</p>

      {items ? (
        <FeatureCard items={items} image={image} layout={layout} />
      ) : (
        <div className="mt-16 max-w-full lg:w-[600px] lg:max-w-[600px]">
          <ThemedImage
            lightSrc={image?.lightSrc ?? "/images/integration_bank_light.webp"}
            darkSrc={image?.darkSrc ?? "/images/integration_bank_dark.webp"}
            alt={image?.altText ?? "A preview of the Finflow dashboard"}
            width={2400}
            height={1600}
            className="w-full max-w-full overflow-hidden rounded-xl shadow-2xl dark:shadow-indigo-600/10"
          />
        </div>
      )}
    </section>
  );
};

export default function Product() {
  return (
    <div className="flex flex-col items-center gap-16 px-3 text-center">
      <section
        aria-labelledby="product-title"
        className="animate-slide-up-fade mb-20"
        style={{
          animationDuration: "600ms",
          animationFillMode: "backwards",
        }}
      >
        <div>
          <h1 className="mt-2 inline-block bg-gradient-to-br from-gray-900 to-gray-800 bg-clip-text py-2 text-4xl font-bold tracking-tighter text-transparent dark:from-gray-50 dark:to-gray-300 sm:text-6xl md:text-6xl">
            Ta kontroll över din ekonomi <br />
            med smarta verktyg
          </h1>
          <p className="mt-6 text-lg text-gray-700 dark:text-gray-400">
            Få full kontroll över din ekonomi med realtidsrapporter, interaktiva
            grafer och detaljerade transaktionsanalyser. Följ dina utgifter mot
            budget och filtrera enkelt data för djupare insikter.
          </p>
        </div>



        <div className="mb-auto mt-16 flex w-full items-center justify-center p-4 sm:mt-20">
          <IntegrationLogoCloud />
        </div>
      </section>

      <div
        className="animate-slide-up-fade relative mx-auto h-fit"
        style={{ animationDuration: "1400ms" }}
      >
        <ThemedImage
          lightSrc="/images/company_dash_default_light.webp"
          darkSrc="/images/company_dash_default_dark.webp"
          alt="A preview of the Finflow dashboard"
          width={2400}
          height={1600}
          className="rounded-xl shadow-2xl dark:shadow-indigo-600/10"
        />
        <div
          className="absolute inset-x-0 -bottom-16 h-2/4 max-w-full bg-gradient-to-t from-white via-white to-transparent dark:from-gray-950 dark:via-gray-950 lg:-bottom-20 lg:h-1/4"
          aria-hidden="true"
        />
      </div>

      <FeatureSection
        id="snabbare-betalningar"
        badgeText="Snabbare betalningar"
        header="Få betalt i tid med automatiska SMS-påminnelser"
        body="Ställ in veckovis eller månadsvis frekvens – eller skicka manuellt vid behov. Påminnelserna går ut året runt, helt automatiskt."
        items={[
          {
            title: "Automatiska påminnelser",
            content:
              "Systemet kontrollerar dagligen obetalda fakturor och skickar SMS-påminnelser automatiskt till kunderna.",
          },
          {
            title: "Konfigurerbar frekvens",
            content:
              "Välj mellan veckovis eller månadsvis frekvens för påminnelser, anpassat efter dina behov.",
          },
          {
            title: "Manuell kontroll",
            content:
              "Skicka påminnelser manuellt för specifika fakturor när du behöver extra uppmärksamhet.",
          },
        ]}
        image={{
          lightSrc: "/images/feature_sms_reminder_light.webp",
          darkSrc: "/images/feature_sms_reminder_dark.webp",
          altText: "SMS notifications preview",
        }}
        layout="right"
      />

      <FeatureSection
        id="effektiv-fakturering"
        badgeText="Effektiv fakturering"
        header="Skapa fakturor direkt från tidregistrering"
        body="Transformera dina registrerade timmar till professionella fakturor med några klick. Välj period, kund och generera automatiskt i Fortnox."
        items={[
          {
            title: "Direkt integration med Fortnox",
            content:
              "Skapa fakturor direkt i Fortnox baserat på dina tidregistreringsrader utan manuellt arbete.",
          },
          {
            title: "Gruppering per kund och period",
            content:
              "Välj tidsperiod och kund, så grupperar systemet automatiskt alla relevanta timmar.",
          },
          {
            title: "Automatisk markering",
            content:
              "Tidregistreringsrader markeras automatiskt som fakturerade för att undvika dubbelräkning.",
          },
        ]}
        image={{
          lightSrc: "/images/feature_invoicing_light.webp",
          darkSrc: "/images/feature_invoicing_dark.webp",
          altText: "TimeTracker invoicing preview",
        }}
        layout="left"
      />

      <FeatureSection
        id="smart-tidrapportering"
        badgeText="Smart tidrapportering"
        header="Följ och analysera arbetstid enkelt"
        body="Registrera tid, skapa rapporter och få insikter om hur tiden används. Perfekt för projektledning och lönehantering."
        items={[
          {
            title: "Enkel tidregistrering",
            content:
              "Registrera arbetstid, övertid, resor och andra aktiviteter med användarvänligt gränssnitt.",
          },
          {
            title: "Detaljerade rapporter",
            content:
              "Skapa månadsrapporter grupperade per användare och aktivitetstyp för tydlig översikt.",
          },
          {
            title: "Automatisk sync till Fortnox",
            content:
              "Godkänd tidregistrering synkroniseras automatiskt till Fortnox för lönehantering.",
          },
        ]}
        image={{
          lightSrc: "/images/feature_timereport_light.webp",
          darkSrc: "/images/feature_timereport_dark.webp",
          altText: "TimeTracker reporting preview",
        }}
        layout="right"
      />

      <FeatureSection
        id="smidig-integration"
        badgeText="Smidig integration"
        header="All din ekonomi på ett ställe"
        body="Koppla enkelt ihop flera bankkonton för att få en helhetsbild av din ekonomi. Slipp manuella uppdateringar och låt vår smarta plattform hålla dig uppdaterad med automatiska synkroniseringar i realtid."
        items={[
          {
            title: "Smidig ekonomiöversikt",
            content:
              "Se alla dina konton på ett och samma ställe för en tydlig helhetsbild av din ekonomi.",
          },
          {
            title: "Automatiska uppdateringar",
            content:
              "Slipp manuellt arbete - vår plattform synkroniserar dina transaktioner i realtid så att du alltid har den senaste informationen.",
          },
          {
            title: "Enkel anslutning",
            content:
              "Koppla ihop dina bankkonton och finansiella tjänster på några sekunder med vår säkra och smidiga integration.",
          },
        ]}
        image={{
          lightSrc: "/images/integration_bank_light.webp",
          darkSrc: "/images/integration_bank_dark.webp",
          altText: "Bank integration preview",
        }}
        layout="left"
      />

      <FeatureSection
        id="avancerade-rapporter"
        badgeText="Avancerade rapporter"
        header="Avancerade uttryck i enkelt format"
        body="Skapa kraftfulla rapporter med avancerade beräkningar och formler. Använd välbekanta Excel-liknande uttryck för att bygga skräddarsydda analyser som passar just dina behov."
        image={{
          lightSrc: "/images/feature_resultatrapport_light.webp",
          darkSrc: "/images/feature_resultatrapport_dark.webp",
          altText: "Dataskydd",
        }}
      />

      <FeatureSection
        id="insikter-i-realtid"
        badgeText="Insikter i realtid"
        header="Fatta smartare ekonomiska beslut"
        body="Analysera dina inkomster, utgifter och sparvanor med djupgående rapporter och interaktiva grafer. Upptäck trender och identifiera besparingsmöjligheter som hjälper dig att nå dina ekonomiska mål snabbare."
        image={{
          lightSrc: "/images/feature_fakturarapport_light.webp",
          darkSrc: "/images/feature_fakturarapport_dark.webp",
          altText: "A preview of the Finflow dashboard",
        }}
      />

      <Cta />
    </div>
  );
}
