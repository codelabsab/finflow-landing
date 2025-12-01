import Link from "next/link";

import { Button } from "~/components/ui/button";
import { ArrowAnimated } from "~/components/ui/ArrowAnimated";

import { CompanyLogo } from "../../public/CompanyLogo";
import { siteConfig } from "./siteConfig";

export default function NotFound() {
  return (
    <div className="flex h-screen flex-col items-center justify-center">
      <Link href={siteConfig.baseLinks.home}>
        <CompanyLogo className="my-6 h-full" />
      </Link>
      <p className="mt-6 text-4xl font-semibold text-brand-primary sm:text-5xl">
        404
      </p>
      <h1 className="mt-4 text-2xl font-semibold text-text-primary">
        Sidan kunde inte hittas
      </h1>
      <p className="mt-2 text-sm text-text-secondary">
        Ledsen, vi kunde inte hitta sidan du letade efter.
      </p>
      <Button asChild className="group mt-8">
        <Link href={siteConfig.baseLinks.home}>
          Gå tillbaka till startsidan
          <ArrowAnimated
            className="stroke-text-invertedPrimary"
            aria-hidden="true"
          />
        </Link>
      </Button>
    </div>
  );
}
