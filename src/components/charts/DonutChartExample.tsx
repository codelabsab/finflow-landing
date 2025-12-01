import { Card, DonutChart } from "@tremor/react";

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

const data = [
  {
    name: "Personal",
    amount: 1250000,
    share: "32.3%",
    href: "#",
    borderColor: "bg-cyan-500",
  },
  {
    name: "Marknadsföring",
    amount: 765000,
    share: "19.8%",
    href: "#",
    borderColor: "bg-green-500",
  },
  {
    name: "Research & Utveckling",
    amount: 520000,
    share: "13.4%",
    href: "#",
    borderColor: "bg-orange-500",
  },
  {
    name: "Abonnemang & Licenser",
    amount: 925000,
    share: "23.9%",
    href: "#",
    borderColor: "bg-pink-500",
  },
  {
    name: "Lokalhyra",
    amount: 385150,
    share: "10%",
    href: "#",
    borderColor: "bg-purple-500",
  },
];

const currencyFormatter = (amount: number | bigint): string => {
  return new Intl.NumberFormat("sv-SE", {
    style: "currency",
    currency: "SEK",
  }).format(amount);
};

export default function DonutChartExample() {
  const formattedData = data.map((item) => ({
    ...item,
    formattedAmount: currencyFormatter(item.amount),
  }));

  return (
    <>
      <Card className="rounded-xl shadow-lg ring-1 ring-border-primary dark:data-[state=active]:shadow-indigo-900/30 sm:mx-auto sm:max-w-xl">
        <h3 className="text-tremor-default font-medium text-tremor-content-strong dark:text-dark-tremor-content-strong">
          Utgifter per kategori
        </h3>
        <p className="mt-1 text-tremor-default leading-6 text-tremor-content dark:text-dark-tremor-content">
          Företagets utgifter per kategori under det senaste kvartalet.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-0 sm:grid-cols-2 sm:gap-8">
          <DonutChart
            data={data}
            category="amount"
            index="name"
            showTooltip={false}
            className="mt-10 h-40 font-medium"
            colors={["cyan", "green", "orange", "pink", "purple"]}
          />
          <div className="mx-auto mt-6 grid grid-cols-1 gap-y-3 sm:grid-cols-2 sm:gap-8">
            <ul role="list" className="space-y-3">
              {formattedData.map((item) => (
                <li key={item.name} className="flex space-x-3">
                  <span
                    className={classNames(
                      item.borderColor,
                      "w-1 shrink-0 rounded",
                    )}
                  />
                  <div>
                    <p className="text-tremor-default font-medium text-tremor-content-strong dark:text-dark-tremor-content-strong">
                      {item.formattedAmount}{" "}
                      <span className="font-normal">({item.share})</span>
                    </p>
                    <p className="mt-0.5 whitespace-nowrap text-tremor-default text-gray-400">
                      {item.name}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>
    </>
  );
}
