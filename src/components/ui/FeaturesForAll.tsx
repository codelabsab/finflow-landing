"use client";

import type { FunctionComponent } from "react";
import React from "react";
import Image from "next/image";

import ThemedImage from "~/components/ui/ThemedImage";
import BoxReveal from "../magicui/box-reveal";

const FeaturesForAll: FunctionComponent = () => {
  const features = [
    {
      name: "Lägg till och ta bort grafer",
      description: "Skräddarsy dina vyer precis som du önskar.",
    },
    {
      name: "Växla mellan olika vyer",
      description: "Välj mellan olika vyer för att se data på olika sätt.",
    },
    {
      name: "Realtidsdata",
      description:
        "Synkronisera de senaste förändringarna från Fortnox i realtid.",
    },
  ];

  return (
    <div className="px-3">
      <section
        aria-labelledby="global-database-title"
        className="relative mx-auto mt-28 flex w-full max-w-6xl flex-col items-center justify-center overflow-hidden rounded-3xl bg-gray-950 pt-24 md:mt-40"
      >
        <div className="absolute top-[17rem] size-[40rem] rounded-full blur-3xl md:top-[20rem]" />
        <div className="relative z-20 flex justify-center">
          <div className="inline-block rounded-lg border border-green-400/20 bg-indigo-800/20 px-3 py-1.5 font-semibold uppercase leading-4 tracking-tight sm:text-sm">
            <span className="bg-gradient-to-b from-indigo-200 to-green-400 bg-clip-text text-transparent">
              Optimerat för Fortnox & Visma
            </span>
          </div>
        </div>
        <h2
          id="global-database-title"
          className="relative z-20 mt-6 inline-block bg-gradient-to-b from-white to-indigo-100 bg-clip-text px-2 text-center text-5xl font-bold tracking-tighter text-transparent md:text-8xl"
        >
          Finflow <br /> grafer för alla
        </h2>

        <div className="relative z-10 grid grid-cols-1 gap-x-10 gap-y-6">
          <div className="hidden rounded-lg border border-white/[3%] bg-white/[1%] bg-gradient-to-b from-transparent to-indigo-800/[10%] px-2 py-2 shadow-xl backdrop-blur md:block md:grid-cols-3 md:p-4">
            <BoxReveal boxColor={"transparent"} duration={0.6}>
              <video
                width="640"
                height="480"
                loop
                muted
                autoPlay
                className="rounded-md"
              >
                <source src="videos/budget.mp4" type="video/mp4" />
                Din webbläsare stödjer inte video.
              </video>
            </BoxReveal>
          </div>
        </div>
        <div className="block rounded-lg border border-white/[3%] bg-white/[1%] bg-gradient-to-b from-transparent to-indigo-800/[10%] px-2 py-2 shadow-xl backdrop-blur md:hidden md:grid-cols-3 md:p-4">
          <BoxReveal boxColor={"transparent"} duration={0.6}>
            <ThemedImage
              lightSrc="/images/dash_section_modify_layout_light.webp"
              darkSrc="/images/dash_section_modify_layout_dark.webp"
              alt="Select layout section"
              width={400}
              height={400}
              className="w-full max-w-full overflow-hidden rounded-xl shadow-2xl dark:shadow-indigo-600/10"
            />
          </BoxReveal>
        </div>
        <div className="relative z-0 -mt-16 h-[32rem] w-full overflow-hidden sm:-mt-32 md:-mt-72">
          <div className="absolute inset-x-16 bottom-12 m-auto max-w-4xl md:inset-x-0 md:top-2/3 lg:-inset-x-12">
            <div className="grid grid-cols-1 gap-6 rounded-lg border border-white/[3%] bg-white/[1%] px-6 py-6 shadow-xl backdrop-blur md:grid-cols-3 md:p-8">
              {features.map((item) => (
                <BoxReveal
                  key={item.name}
                  boxColor={"transparent"}
                  duration={0.6}
                >
                  <div className="flex flex-col gap-2">
                    <h3 className="whitespace-nowrap bg-gradient-to-b from-indigo-300 to-indigo-500 bg-clip-text text-lg font-semibold text-transparent md:text-xl">
                      {item.name}
                    </h3>
                    <p className="text-sm leading-6 text-indigo-200/40">
                      {item.description}
                    </p>
                  </div>
                </BoxReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FeaturesForAll;
