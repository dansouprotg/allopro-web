import React from "react";

export function SectionEyebrow({
  num,
  label,
  tone = "blue",
  centered = false,
}: {
  num: string;
  label: string;
  tone?: "blue" | "red" | "light";
  centered?: boolean;
}) {
  const tones = {
    blue: "bg-[#EDF2FE] text-[#1D4ED8] border-[#D9E4FC]",
    red: "bg-[#FEF1F1] text-[#D43D3B] border-[#FBDADA]",
    light: "bg-white/15 text-white border-white/25",
  };
  const numBg = {
    blue: "bg-[#3A6DF0] text-white",
    red: "bg-[#E54D4B] text-white",
    light: "bg-white text-[#1D4ED8]",
  };

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold tracking-wide uppercase ${
        tones[tone]
      } ${centered ? "mx-auto" : ""}`}
    >
      <span
        className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-extrabold ${numBg[tone]}`}
      >
        {num}
      </span>
      <span>{label}</span>
    </div>
  );
}
