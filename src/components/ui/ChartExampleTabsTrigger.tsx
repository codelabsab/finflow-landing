import React from "react";
import * as Tabs from "@radix-ui/react-tabs";

const TabTrigger = ({
  icon: Icon,
  title,
  description,
  value,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  value: string;
}) => {
  return (
    <Tabs.Trigger
      className="group relative flex flex-1 flex-col items-start justify-start rounded-xl bg-background-primary p-6 text-left shadow-lg ring-1 ring-border-primary"
      value={value}
    >
      <div className="flex items-center gap-4">
        <div className="data-state aspect-square w-fit rounded-lg bg-background-primary p-2 text-text-secondary ring-1 ring-border-primary transition-all group-data-[state=active]:text-brand-primary group-data-[state=active]:shadow-md group-data-[state=active]:shadow-brand-primary/20">
          <Icon aria-hidden="true" className="size-5" />
        </div>
        <p className="font-semibold tracking-tight text-text-primary transition-all group-data-[state=active]:text-brand-primary sm:text-lg">
          {title}
        </p>
      </div>
      <p className="mt-4 leading-7 text-text-secondary">{description}</p>
    </Tabs.Trigger>
  );
};

export default TabTrigger;
