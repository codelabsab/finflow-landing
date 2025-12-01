"use client";

import React from "react";
import Link from "next/link";
import { RiCloseLine, RiMenuLine } from "@remixicon/react";

import { cx } from "~/lib/utils";
import { Button } from "~/components/ui/button";

import { siteConfig } from "~/app/siteConfig";
import useScroll from "~/lib/use-scroll";
import { CompanyLogo } from "../../../public/CompanyLogo";

export function Navigation() {
  const scrolled = useScroll(15);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const mediaQuery: MediaQueryList = window.matchMedia("(min-width: 768px)");
    const handleMediaQueryChange = (event: MediaQueryListEvent) => {
      setOpen(false);
    };
    mediaQuery.addEventListener("change", handleMediaQueryChange);
    handleMediaQueryChange({
      matches: mediaQuery.matches,
    } as MediaQueryListEvent);
    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  return (
    <header
      className={cx(
        "animate-slide-down-fade ease-[cubic-bezier(0.16,1,0.3,1.03)] fixed inset-x-3 top-4 z-50 mx-auto flex max-w-6xl transform-gpu justify-center overflow-hidden rounded-xl border border-transparent px-3 py-2 transition-all duration-300 will-change-transform",
        open === true ? "h-52" : "h-16",
        scrolled || open === true
          ? "backdrop-blur-nav max-w-4xl border-gray-100 bg-white/80 shadow-xl shadow-black/5 dark:border-white/15 dark:bg-black/70"
          : "bg-white/0 dark:bg-gray-950/0",
      )}
    >
      <div className="w-full md:my-auto">
        <div className="relative flex items-start justify-between">
          <Link href={siteConfig.baseLinks.home} aria-label="Home">
            <span className="sr-only">Finflow logo</span>
            <CompanyLogo className="w-28 md:w-32 h-10" />
          </Link>
          <nav className="hidden md:absolute md:left-1/2 md:top-1/2 md:block md:-translate-x-1/2 md:-translate-y-1/2 md:transform">
            <div
              className={cx(
                "flex items-center font-medium transition-[gap]",
                scrolled ? "gap-5" : "gap-10",
              )}
            >
              <Link
                className="whitespace-nowrap px-2 py-1 text-gray-900 transition-colors dark:text-gray-50"
                href={siteConfig.baseLinks.product}
              >
                Produkt
              </Link>

              <Link
                className="whitespace-nowrap px-2 py-1 text-gray-900 transition-colors dark:text-gray-50"
                href="/news"
              >
                Nyheter
              </Link>

            </div>
          </nav>

          <div className="flex gap-x-2 md:hidden">

            <Button
              onClick={() => setOpen(!open)}
              aria-label={"Menu"}
              className="aspect-square p-2"
            >
              {open ? (
                <RiCloseLine aria-hidden="true" className="size-5" />
              ) : (
                <RiMenuLine aria-hidden="true" className="size-5" />
              )}
            </Button>
          </div>
        </div>
        <nav
          className={cx(
            "my-6 flex text-lg ease-in-out will-change-transform md:hidden",
            open ? "" : "hidden",
          )}
        >
          <ul className="space-y-4 font-medium">
            <li onClick={() => setOpen(false)}>
              <Link href={siteConfig.baseLinks.product}>Produkt</Link>
            </li>

            <li onClick={() => setOpen(false)}>
              <Link href="/news">Nyheter</Link>
            </li>

          </ul>
        </nav>
      </div>
    </header>
  );
}
