"use client";

import React from "react";

type InputFieldProps = {
  label: string;
  type: "email" | "password" | "text";
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  autoComplete?: string;
  leftIcon?: React.ReactNode;
  rightAction?: React.ReactNode;
};

export function InputField({
  label,
  type,
  value,
  onChange,
  placeholder,
  autoComplete,
  leftIcon,
  rightAction,
}: InputFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="text-[13px] font-bold text-[#2E3E41] dark:text-[#94A3B8] tracking-tight">{label}</div>

      <div className="relative group">
        {leftIcon ? (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#00849A]/60 dark:text-[#94A3B8]/60 group-focus-within:text-[#00849A] transition-colors duration-300">{leftIcon}</div>
        ) : null}

        <input
          value={value}
          type={type}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={[
            "w-full rounded-[12px] border border-[#D5E0E1]/60 dark:border-[#475569]/50 bg-white/[0.12] dark:bg-[#253235]/20",
            "h-[46px] px-3",
            leftIcon ? "pl-[42px]" : "",
            rightAction ? "pr-[42px]" : "",
            "text-[14px] text-[#2E3E41] dark:text-[#D5E0E1] placeholder:text-[#00849A]/40 dark:placeholder:text-[#64748b]/50",
            "focus:outline-none focus:ring-[3px] focus:ring-[#00849A]/20 focus:border-[#00849A] dark:focus:ring-[#00849A]/15 dark:focus:border-[#00849A]",
            "hover:border-[#00849A]/30 dark:hover:border-[#00849A]/30",
            "transition-all duration-300 ease-out",
          ].join(" ")}
        />

        {rightAction ? (
          <div className="absolute right-2 top-1/2 -translate-y-1/2">{rightAction}</div>
        ) : null}
      </div>
    </div>
  );
}
