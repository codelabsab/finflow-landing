import {
  RiLinksLine,
  RiPlugLine,
  RiShieldKeyholeLine,
  RiStackLine,
  RiTimeLine,
} from "@remixicon/react";

import { Badge } from "../Badge";
import DonutChartExample from "../charts/DonutChartExample";
import KpiCardExample from "../charts/KpiCardExample";
import ChartExampleTabs from "./ChartExampleTabs";

const features = [
  {
    name: "Ekonomiska Översikter",
    description: "Visualisera din bokföring med detaljerade grafer.",
    icon: RiStackLine,
  },
  {
    name: "Automatiserade Rapporter",
    description: "Skapa skräddarsydda rapporter och dela dem med kollegor.",
    icon: RiPlugLine,
  },
  {
    name: "Bankintegrationer",
    description:
      "Vi stödjer alla banker. Sök och filtrera bland dina transaktioner.",
    icon: RiLinksLine,
  },
  {
    name: "Real-Time Uppdateringar",
    description: "Få omedelbara uppdateringar och insikter om dina data.",
    icon: RiTimeLine,
  },
];

export default function ChartExample() {
  return (
    <section
      aria-labelledby="code-example-title"
      className="mx-auto mt-28 w-full max-w-6xl px-3"
    >
      <div className="flex justify-center">
        <Badge>Enklare bokföring</Badge>
      </div>
      <h2
        id="code-example-title"
        className="mt-2 bg-gradient-to-br from-gray-900 to-gray-800 bg-clip-text py-2 text-center text-4xl font-bold tracking-tighter text-transparent dark:from-gray-50 dark:to-gray-300 sm:text-6xl md:text-6xl"
      >
        Skapad av företagare, <br /> för företagare.
      </h2>
      <p className="mx-auto mt-6 max-w-2xl text-center text-lg text-gray-600 dark:text-gray-400">
        Finflow erbjuder kraftfulla och uttrycksfulla verktyg för att dynamiskt
        anpassa dina egna dashboards, skapa detaljerade rapporter och dela dem
        med kollegor i din organisation. Du kan även bjuda in nya medlemmar till
        ditt företag och samarbeta för att få ut det mesta av din ekonomiska
        data.
      </p>
      <ChartExampleTabs
        tab2={<KpiCardExample />}
        tab1={<DonutChartExample />}
      />
      <dl className="mt-24 grid grid-cols-4 gap-14">
        {features.map((item) => (
          <div
            key={item.name}
            className="col-span-full text-center sm:col-span-2 sm:text-left lg:col-span-1"
          >
            <div className="mx-auto w-fit rounded-lg p-2 shadow-md shadow-indigo-400/30 dark:shadow-indigo-600/30 sm:mx-0">
              <item.icon
                aria-hidden="true"
                className="size-6 text-indigo-600 dark:text-indigo-400"
              />
            </div>
            <dt className="mt-6 font-semibold text-gray-900 dark:text-gray-50">
              {item.name}
            </dt>
            <dd className="mt-2 leading-7 text-gray-600 dark:text-gray-400">
              {item.description}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
