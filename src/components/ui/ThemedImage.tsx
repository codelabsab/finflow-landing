"use client";

import Image from "next/image";
import { useTheme } from "next-themes";

const ThemedImage = ({
  lightSrc,
  darkSrc,
  alt,
  width,
  height,
  className,
}: {
  lightSrc: string;
  darkSrc: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}) => {
  const { resolvedTheme } = useTheme();

  // Determine dark mode immediately from DOM class to avoid wrong image on initial paint.
  const isDomDark =
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark");

  const isDark =
    resolvedTheme === "dark" || (resolvedTheme == null && isDomDark);

  // Render both versions and swap purely via CSS to avoid any timing issues.
  return (
    <>
      <Image
        src={lightSrc}
        alt={alt}
        width={width}
        height={height}
        sizes="100vw"
        className={`${className ?? ""} block dark:hidden`}
        priority={!isDark}
      />
      <Image
        src={darkSrc}
        alt={alt}
        width={width}
        height={height}
        sizes="100vw"
        className={`${className ?? ""} hidden dark:block`}
        priority={isDark}
      />
    </>
  );
};

export default ThemedImage;
