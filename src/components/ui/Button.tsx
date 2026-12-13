import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-bold rounded-full transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-[#E54D4B] text-white hover:bg-[#D43D3B] shadow-sm hover:shadow-md active:scale-[0.98]",
    secondary:
      "bg-[#3A6DF0] text-white hover:bg-[#1D4ED8] shadow-sm hover:shadow-md active:scale-[0.98]",
    outline:
      "bg-white text-[#1E293B] border border-slate-200 hover:border-[#3A6DF0] hover:text-[#3A6DF0]",
    ghost:
      "bg-transparent text-slate-600 hover:text-[#1D4ED8] hover:bg-[#EDF2FE]",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3.5 text-sm sm:text-base",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
