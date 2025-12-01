// 'use client';
import { BadgeDelta, Card } from "@tremor/react";

import { cx } from "~/lib/utils";

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

const data = [
  {
    name: "Intäkter",
    stat: "3 290 tkr",
    previousStat: "3 012 tkr",
    change: "9.2%",
    changeType: "increase",
    isIncreasePositive: true,
  },
  {
    name: "Kostnader",
    stat: "1 520 tkr",
    previousStat: "1 110 tkr",
    change: "11.2%",
    changeType: "moderateDecrease",
    isIncreasePositive: true,
  },
  {
    name: "Resultat",
    stat: "520 tkr",
    previousStat: "520 tkr",
    change: "0%",
    changeType: "unchanged",
    isIncreasePositive: true,
  },
];

function getBgColor(changeType: string) {
  switch (changeType) {
    case "unchanged":
      return "bg-[#FFF6ED]";
    case "increase":
      return "bg-[#ECFDF3]";
    case "moderateDecrease":
      return "bg-[#FEF3F2]";
    default:
      return "";
  }
}

export default function KpiCardExample() {
  return (
    <>
      <div className="space-y-4 sm:mx-auto sm:max-w-xl">
        {data.map((item) => (
          <Card
            key={item.name}
            className={classNames(
              "rounded-xl shadow-lg ring-1 ring-border-primary dark:data-[state=active]:shadow-indigo-900/30 sm:mx-auto sm:max-w-xl",
            )}
          >
            <p className="text-tremor-default font-medium text-tremor-content dark:text-dark-tremor-content">
              {item.name}
            </p>
            <div className="mt-1 flex items-baseline space-x-2.5">
              <p className="text-tremor-metric font-semibold text-tremor-content-strong dark:text-dark-tremor-content-strong">
                {item.stat}
              </p>
              <p className="text-tremor-default text-tremor-content dark:text-dark-tremor-content">
                från {item.previousStat}
              </p>
            </div>
            <div className="mt-[14px] flex items-center space-x-2">
              <BadgeDelta
                deltaType={item.changeType}
                isIncreasePositive={item.isIncreasePositive}
                className={cx(
                  "rounded-xl py-1 ring-0",
                  getBgColor(item.changeType),
                )}
              >
                {item.change}
              </BadgeDelta>
              <p className="text-tremor-default text-gray-400">
                från föregående månad
              </p>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
