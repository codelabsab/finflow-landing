import Link from "next/link";

import ThemedImage from "~/components/ui/ThemedImage";

export const IntegrationLogoCloud = () => {
  return (
    <div
      className="animate-slide-up-fade flex flex-col items-center justify-center gap-16 md:flex-row"
      style={{ animationDuration: "1500ms" }}
    >
      <Link
        href="https://www.fortnox.se?utm_source=integrator&utm_medium=link&utm_campaign=fortnox-hos-integrator"
        target="_blank"
      >
        <ThemedImage
          alt="Fortnox"
          lightSrc="/logo/fortnox-logo-light.svg"
          darkSrc="/logo/fortnox-logo-dark.svg"
          width={150}
          height={50}
          className="max-h-12 w-full object-contain"
        />
      </Link>
      <Link href="https://www.spiris.se/" target="_blank">
        <ThemedImage
          alt="Visma"
          lightSrc="/logo/visma-logo-light.svg"
          darkSrc="/logo/visma-logo-dark.svg"
          width={150}
          height={50}
          className="max-h-10 mt-2 w-full object-contain"
        />
      </Link>
      <Link href="https://sie.se/" target="_blank">
        <ThemedImage
          alt="SIE"
          lightSrc="/logo/sie-logo-light.jpg"
          darkSrc="/logo/sie-logo-light.jpg"
          width={150}
          height={50}
          className="max-h-16 w-full rounded bg-white object-contain p-1"
        />
      </Link>
    </div>
  );
};
