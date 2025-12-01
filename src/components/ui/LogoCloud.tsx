import { Logos } from "./Logos";

export default function LogoCloud() {
  return (
    <section
      id="logo cloud"
      aria-label="Company logos"
      className="animate-slide-up-fade mt-24 flex flex-col items-center justify-center gap-y-6 text-center sm:mt-32"
      style={{ animationDuration: "1500ms" }}
    >
      <p className="text-lg font-medium tracking-tighter text-gray-800 dark:text-gray-200">
        Några av våra kunder som litar på oss
      </p>
      <div className="flex flex-wrap justify-center gap-2 gap-y-4 text-gray-900 dark:text-gray-200 md:gap-10 md:gap-x-20">
        <div className="flex h-36 w-full sm:w-44 items-center justify-center">
          <Logos.CodeLabs className="h-32 w-32 object-contain" />
        </div>
        <div className="flex h-36 w-full sm:w-44 items-center justify-center">
          <Logos.Nmss className="h-32 w-32 object-contain" />
        </div>
        <div className="flex h-36 w-full sm:w-44 items-center justify-center">
          <Logos.MBC className="h-32 w-32 object-contain" />
        </div>
        <div className="flex h-36 w-full sm:w-44 items-center justify-center">
          <Logos.Arboristen className="h-32 w-32 object-contain" />
        </div>
        <div className="flex h-36 w-full sm:w-44 items-center justify-center">
          <Logos.R1MaleriDesign className="h-32 w-32 object-contain" />
        </div>
      </div>
    </section>
  );
}
