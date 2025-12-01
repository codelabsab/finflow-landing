"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { RiBarChartLine, RiDonutChartLine } from "@remixicon/react";

import TabTrigger from "./ChartExampleTabsTrigger";

export default function ChartExampleTabs({
  tab1,
  tab2,
}: {
  tab1?: any;
  tab2?: any;
}) {
  return (
    <Tabs.Root
      className="mt-14 grid grid-cols-12 gap-8"
      defaultValue="tab1"
      orientation="vertical"
    >
      <Tabs.List
        className="col-span-full flex w-full flex-col gap-8 md:order-2 md:col-span-5"
        aria-label="Select code"
      >
        <TabTrigger
          icon={RiDonutChartLine}
          title="Utgifter per kategori"
          description="Visualisera dina utgifter i olika kategorier så som kostnadsställe, projekt, konto och mer."
          value="tab1"
        />
        <TabTrigger
          icon={RiBarChartLine}
          title="Försäljningsöversikt"
          description="En omfattande översikt över försäljningens utveckling under året jämfört med föregående år."
          value="tab2"
        />
      </Tabs.List>
      <div className="col-span-full md:col-span-7">
        <Tabs.Content value="tab1">{tab1}</Tabs.Content>
        <Tabs.Content value="tab2">{tab2}</Tabs.Content>
      </div>
    </Tabs.Root>
  );
}
