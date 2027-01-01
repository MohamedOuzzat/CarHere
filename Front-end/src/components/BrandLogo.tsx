import Image from "next/image";

type Tone = "onDark" | "adaptive";

/** CarHere circular mark + wordmark ("Car" regular, "Here" accent). */
export default function BrandLogo({
  tone = "onDark",
  markClassName = "h-10 w-10 md:h-11 md:w-11",
  textClassName = "text-[1.4rem] md:text-[1.6rem]",
  stacked = false,
}: {
  tone?: Tone;
  markClassName?: string;
  textClassName?: string;
  stacked?: boolean;
}) {
  const carColor = tone === "onDark" ? "text-white" : "text-[#2E3E41] dark:text-white";
  return (
    <span className={`flex items-center select-none ${stacked ? "flex-col gap-4" : "gap-2.5"}`}>
      <Image
        src="/logo-mark.svg"
        alt="CarHere logo"
        width={88}
        height={88}
        priority
        unoptimized
        className={`${markClassName} shrink-0 rounded-full object-contain drop-shadow-[0_1px_6px_rgba(165,230,90,0.25)]`}
      />
      <span
        className={`font-[family-name:var(--font-brand)] leading-none tracking-[0.01em] ${textClassName}`}
        style={{ fontFamily: "var(--font-brand), 'Plus Jakarta Sans', sans-serif" }}
      >
        <span className={`font-medium ${carColor}`}>Car</span>
        <span className="font-bold text-[#A5E65A]">Here</span>
      </span>
    </span>
  );
}
