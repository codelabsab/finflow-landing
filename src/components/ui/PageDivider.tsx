import React from "react";

type DividerVariant =
  | "simple-line"
  | "gradient-line"
  | "dots"
  | "wave"
  | "zigzag"
  | "geometric"
  | "brand-gradient"
  | "subtle-pattern";

type PageDividerProps = {
  variant?: DividerVariant;
  className?: string;
  height?: "sm" | "md" | "lg" | "xl";
  color?: "gray" | "brand" | "subtle" | "white";
};

export default function PageDivider({
  variant = "gradient-line",
  className = "",
  height = "md",
  color = "gray",
}: PageDividerProps) {
  const heightClasses = {
    sm: "h-4",
    md: "h-8",
    lg: "h-16",
    xl: "h-24",
  };

  const colorClasses = {
    gray: "border-gray-100 dark:border-gray-800",
    brand: "border-brand-primary/20",
    subtle: "border-gray-50 dark:border-gray-900",
    white: "border-white/20",
  };

  const renderDivider = () => {
    switch (variant) {
      case "simple-line":
        return (
          <div
            className={`w-full border-t ${colorClasses[color]} ${className}`}
          />
        );

      case "gradient-line":
        return (
          <div className={`w-full ${className}`}>
            <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-300 to-transparent dark:via-gray-700" />
          </div>
        );

      case "dots":
        return (
          <div
            className={`flex w-full items-center justify-center ${className}`}
          >
            <div className="flex space-x-2">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="h-2 w-2 rounded-full bg-gray-300 dark:bg-gray-700"
                />
              ))}
            </div>
          </div>
        );

      case "wave":
        return (
          <div className={`w-full ${className}`}>
            <svg
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <path
                d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
                opacity=".25"
                className="fill-gray-200 dark:fill-gray-800"
              />
              <path
                d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
                opacity=".5"
                className="fill-gray-300 dark:fill-gray-700"
              />
              <path
                d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
                className="fill-gray-400 dark:fill-gray-600"
              />
            </svg>
          </div>
        );

      case "zigzag":
        return (
          <div className={`w-full ${className}`}>
            <svg
              viewBox="0 0 1200 40"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <path
                d="M0,20 L50,10 L100,20 L150,10 L200,20 L250,10 L300,20 L350,10 L400,20 L450,10 L500,20 L550,10 L600,20 L650,10 L700,20 L750,10 L800,20 L850,10 L900,20 L950,10 L1000,20 L1050,10 L1100,20 L1150,10 L1200,20"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                className="text-gray-300 dark:text-gray-700"
              />
            </svg>
          </div>
        );

      case "geometric":
        return (
          <div className={`w-full ${className}`}>
            <div className="flex justify-center space-x-4">
              <div className="h-3 w-3 rotate-45 bg-gray-300 dark:bg-gray-700" />
              <div className="h-3 w-3 rounded-full bg-gray-300 dark:bg-gray-700" />
              <div className="h-3 w-3 bg-gray-300 dark:bg-gray-700" />
              <div className="h-3 w-3 rotate-45 bg-gray-300 dark:bg-gray-700" />
            </div>
          </div>
        );

      case "brand-gradient":
        return (
          <div className={`w-full ${className}`}>
            <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent" />
          </div>
        );

      case "subtle-pattern":
        return (
          <div className={`w-full ${className}`}>
            <div className="flex justify-center space-x-1">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="h-1 w-1 rounded-full bg-gray-200 dark:bg-gray-800"
                  style={{ opacity: 0.3 + (i % 3) * 0.2 }}
                />
              ))}
            </div>
          </div>
        );

      default:
        return (
          <div
            className={`w-full border-t ${colorClasses[color]} ${className}`}
          />
        );
    }
  };

  return (
    <div
      className={`${heightClasses[height]} flex items-center justify-center`}
    >
      {renderDivider()}
    </div>
  );
}
