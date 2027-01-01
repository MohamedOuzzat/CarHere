import React from "react";
import BrandLogo from "@/components/BrandLogo";

export function Logo() {
  return (
    <div className="flex items-center select-none">
      <BrandLogo tone="adaptive" markClassName="h-16 w-16 sm:h-20 sm:w-20" textClassName="text-4xl sm:text-5xl" />
    </div>
  );
}
