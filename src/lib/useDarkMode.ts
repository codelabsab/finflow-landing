import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

export const useDarkMode = () => {
  const { theme, resolvedTheme } = useTheme();
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Determine if dark mode is active
    const isSystemDark =
      resolvedTheme === "dark" ||
      (theme === "system" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);

    setIsDarkMode(isSystemDark);
  }, [theme, resolvedTheme]);

  return isDarkMode;
};