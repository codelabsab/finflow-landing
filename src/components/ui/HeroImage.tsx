"use client";

import { BorderBeam } from "../magicui/border-beam";
import ThemedImage from "./ThemedImage";

export default function HeroImage() {
  return (
    <div className="relative w-full">
      <div className="rounded-2xl bg-slate-50/40 p-2 ring-1 ring-inset ring-slate-200/50 dark:bg-gray-900/70 dark:ring-white/10">
        <div className="rounded-xl bg-white ring-1 ring-slate-900/5 dark:bg-slate-950 dark:ring-white/15">
          <ThemedImage
            lightSrc="/images/company_dash_default_light.webp"
            darkSrc="/images/company_dash_default_dark.webp"
            alt="A preview of the Finflow dashboard"
            width={2400}
            height={1600}
            className="rounded-xl shadow-2xl dark:shadow-indigo-600/10"
          />
        </div>
      </div>
      <div className="absolute inset-0 overflow-hidden rounded-2xl">
        <BorderBeam
          size={250}
          duration={12}
          delay={9}
          className="rounded-2xl"
        />
      </div>
    </div>
  );
}
