"use client";

import Link from "next/link";
import Balancer from "react-wrap-balancer";

import { Button } from "~/components/ui/button";
import { useDarkMode } from "~/lib/useDarkMode";

export default function Cta() {
  const isDarkMode = useDarkMode();

  return (
    <section
      aria-labelledby="cta-title"
      className="sm:mt-32 mx-auto mb-20 mt-16 max-w-6xl p-1 px-2"
    >
      <div className="relative flex items-center justify-center">
        <div
          className="mask pointer-events-none absolute -z-10 select-none opacity-70"
          aria-hidden="true"
        >
          <div
            className="flex flex-col gap-2 h-[50vh] w-[80vw]"
            style={{
              // backgroundColor: "transparent", // isDarkMode ? "#060913" : "#ffffff",
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='49' viewBox='0 0 28 49'%3E%3Cg fill-rule='evenodd'%3E%3Cg id='hexagons' fill='%23${isDarkMode ? 'aaaaaa' : '000000'}' fill-opacity='0.08' fill-rule='nonzero'%3E%3Cpath d='M13.99 9.25l13 7.5v15l-13 7.5L1 31.75v-15l12.99-7.5zM3 17.9v12.7l10.99 6.34 11-6.35V17.9l-11-6.34L3 17.9zM0 15l12.98-7.5V0h-2v6.35L0 12.69v2.3zm0 18.5L12.98 41v8h-2v-6.85L0 35.81v-2.3zM15 0v7.5L27.99 15H28v-2.31h-.01L17 6.35V0h-2zm0 49v-8l12.99-7.5H28v2.31h-.01L17 42.15V49h-2z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          >
            {/*  {Array.from({ length: 20 }, (_, idx) => (*/}
            {/*    <div key={`outer-${idx}`}>*/}
            {/*      <div className="flex size-full gap-2">*/}
            {/*        {Array.from({ length: 41 }, (_, idx2) => (*/}
            {/*          <div key={`inner-${idx}-${idx2}`}>*/}
            {/*            <div className="size-5 rounded-md shadow shadow-indigo-500/20 ring-1 ring-black/5 dark:shadow-indigo-500/20 dark:ring-white/5"></div>*/}
            {/*          </div>*/}
            {/*        ))}*/}
            {/*      </div>*/}
            {/*    </div>*/}
            {/*  ))}*/}
          </div>
        </div>
        <div className="max-w-4xl">
          <div className="flex flex-col items-center justify-center text-center">
            <div>
              <h3
                id="cta-title"
                className="inline-block bg-gradient-to-t from-gray-900 to-gray-800 bg-clip-text p-2 text-4xl font-bold tracking-tighter text-transparent dark:from-gray-50 dark:to-gray-300 md:text-6xl"
              >
                Redo att komma igång?
              </h3>
              <p className="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-400 sm:text-lg">
                <Balancer>
                  Skapa ett konto eller bli inbjuden av en medlem.
                </Balancer>
              </p>
            </div>
            {/*<div className="mt-14 w-full rounded-[16px] bg-gray-300/5 p-1.5 ring-1 ring-black/[3%] backdrop-blur dark:bg-gray-900/10 dark:ring-white/[3%]">*/}

            <p className="mt-4 text-xs text-gray-600 dark:text-gray-400 sm:text-sm">
              Osäker på hur du ska börja?{" "}
              <Link
                href="mailto:contact@finflow.se?subject=Jag%20vill%20prata%20med%20säljavdelningen"
                target="blank"
                className="font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-500 dark:hover:text-indigo-400"
              >
                Prata med säljavdelningen
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
