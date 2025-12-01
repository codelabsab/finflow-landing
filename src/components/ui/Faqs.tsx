"use client";

import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../Accordion";

const faqs = [
  {
    question: "Hur säkerställer Finflow skyddet av känslig data?",
    answer:
      "Finflow följer strikta säkerhetsprotokoll för att skydda din bokföringsdata. Alla data lagras på våra egna servrar inom norden.",
  },
  {
    question: "Kan Finflow integreras med andra system och applikationer?",
    answer:
      "För närvarande kan Finflow integreras med Fortnox eller Visma (för bokföring) samt Gocardless (för att hämta banktransaktioner).",
  },
  {
    question: "Har Finflow stöd för SIE-filer?",
    answer:
      "Ja, Finflow stöder uppladdning av SIE-filer. När du använder Finflow med SIE-filer behövs inga licenser i Fortnox eller Visma.",
  },
  {
    question: "Vilka moduler behöver jag för att kunna integrera med Finflow?",
    answer:
      "För att använda Finflow med Fortnox eller Visma måste ditt konto ha åtkomst till modulerna 'Bokföring', 'Fakturering' och 'Integration'.",
  },
  {
    question: "Vilken nivå av teknisk support och underhåll erbjuder Finflow?",
    answer:
      "Finflow erbjuder omfattande teknisk support och underhåll för alla våra kunder. Vårt supportteam är tillgängligt via e-post och telefon för att hjälpa dig med alla dina frågor och problem.",
  },
  {
    question: "Kan jag dela det jag har skapat med andra?",
    answer:
      "Med Finflow kan du enkelt anpassa dina dashboards och widgets för att visa den information som är viktigast för dig och din organisation. Dessa anpassade vyer kan du sedan dela med dina kollegor.",
  },
  {
    question: "Stödjer Finflow budgetering?",
    answer:
      "Ja, Finflow kan jämföra intäkter för dina konton mot uppsatt budget i Fortnox eller egna värden i Finflow.",
  },
  {
    question:
      "Kan jag ange egna värden och använda avancerade uttryck i Finflow?",
    answer:
      "Ja, i Finflow kan du ange egna värden, använda avancerade uttryck och arbeta med variabler för att anpassa din analys. Detta ger dig flexibilitet att skapa egna beräkningar och filtreringar baserade på dina specifika behov.",
  },
  {
    question: "Kan jag använda Finflow på min mobiltelefon?",
    answer:
      "Ja, Finflow är fullt responsivt och fungerar på alla enheter men upplevs bäst på större skärmar.",
  },
  {
    question:
      "Kan jag använda Finflow utan att integrera med Fortnox eller Visma?",
    answer:
      "Ja, du kan använda Finflow utan att integrera med Fortnox eller Visma. Genom att ladda upp SIE-filer kan du analysera din bokföring direkt i plattformen. Du kan även ansluta din bank för att filtrera och söka bland dina transaktioner.",
  },
  {
    question: "Kan jag exportera min data från Finflow?",
    answer:
      "För närvarande kan du inte exportera din data själv från Finflow. Om du önskar exportera din data, vänligen kontakta vår support så assisterar vi dig.",
  },
  {
    question: "Kan jag använda Finflow för flera företag?",
    answer:
      "Ja, du kan använda Finflow för flera företag. Du kan enkelt växla mellan olika företag i Finflow.",
  },
  {
    question: "Kan jag använda Finflow för att se resultat och balans?",
    answer:
      "Ja, du kan både söka, filtrera i och gräva ner dig i din balansrapporter och resultatrapporter",
  },
  {
    question: "Kan jag använda Finflow för att skapa prognoser?",
    answer: "Nej, Finflow stöder för närvarande inte prognoser.",
  },
  {
    question: "Kan jag använda Finflow för att skapa diagram och grafer?",
    answer:
      "Ja, Finflow innehåller kraftfulla verktyg för att skapa diagram och grafer som hjälper dig att visualisera din bokföringsdata på ett enkelt och överskådligt sätt.",
  },
  {
    question: "Kan jag radera min data från Finflow?",
    answer:
      "Ja, du kan radera din data från Finflow genom att ta bort din integration med Fortnox eller Visma.",
  },
  {
    question: "Hur fungerar SMS-påminnelser för obetalda fakturor?",
    answer:
      "Finflow erbjuder automatiska SMS-påminnelser för obetalda fakturor. Du kan aktivera påminnelser per företag och välja frekvens (veckovis eller månadsvis). Systemet kontrollerar dagligen om det finns obetalda fakturor som behöver påminnelser och skickar SMS automatiskt till kundens mobilnummer.",
  },
  {
    question: "Kan jag skapa fakturor direkt från tidregistrering i Finflow?",
    answer:
      "Ja, med Finflow kan du generera Fortnox-fakturor direkt från dina tidregistreringsrader. Välj en tidsperiod och kund, så skapar systemet automatiskt en faktura i Fortnox baserat på dina registrerade timmar. Detta kräver en aktiv Fortnox-integration med faktureringsbehörighet.",
  },
  {
    question: "Hur synkroniseras tidregistrering med Fortnox?",
    answer:
      "När du godkänner tidregistrering i Finflow synkroniseras den automatiskt till Fortnox som arbetstid eller frånvaro. Varje tidregistreringsrad skapar en motsvarande transaktion i Fortnox. Du kan välja mellan olika orsakskoder som arbetstid, övertid eller frånvaro.",
  },
];

export default function Faqs() {
  return (
    <section className="mt-20 sm:mt-36" aria-labelledby="faq-title">
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-14">
        <div className="col-span-full sm:col-span-5">
          <h2
            id="faq-title"
            className="inline-block scroll-my-24 bg-gradient-to-br from-gray-900 to-gray-800 bg-clip-text py-2 pr-2 text-2xl font-bold tracking-tighter text-transparent dark:from-gray-50 dark:to-gray-300 lg:text-3xl"
          >
            Vanliga Frågor
          </h2>
          <p className="mt-4 text-base leading-7 text-gray-600 dark:text-gray-400">
            Hittar du inte svaret du letar efter? Tveka inte att kontakta vår{" "}
            <Link
              href="mailto:contact@finflow.se"
              target="_blank"
              className="font-medium text-indigo-600 hover:text-indigo-300 dark:text-indigo-400"
            >
              kundsupport
            </Link>
            .
          </p>
        </div>
        <div className="col-span-full mt-6 lg:col-span-7 lg:mt-0">
          <Accordion type="multiple" className="mx-auto">
            {faqs.map((item) => (
              <AccordionItem
                value={item.question}
                key={item.question}
                className="py-3 first:pb-3 first:pt-0"
              >
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent className="text-gray-600 dark:text-gray-400">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
