import React from "react";

interface StepCardProps {
  stepNumber: string;
  title: string;
  description: string;
  image: string;
  accent?: "blue" | "red";
}

export function StepCard({
  stepNumber,
  title,
  description,
  image,
  accent = "blue",
}: StepCardProps) {
  return (
    <div className="rounded-[24px] bg-white border border-slate-200/75 p-5 shadow-[0_10px_28px_rgba(15,23,42,0.05)] flex flex-col">
      <div className="relative rounded-2xl overflow-hidden bg-[#F4F7FE] aspect-square mb-5">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <span
          className={`absolute top-3 left-3 w-8 h-8 rounded-full font-display font-extrabold text-xs text-white flex items-center justify-center shadow-sm ${
            accent === "red" ? "bg-[#E54D4B]" : "bg-[#3A6DF0]"
          }`}
        >
          {stepNumber}
        </span>
      </div>
      <h3 className="font-display font-bold text-lg text-[#0F172A]">{title}</h3>
      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
}
