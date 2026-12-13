import React from "react";

const AVATAR_CONFIGS = [
  { bg: "#EDF2FE", skin: "#8D5524", cap: "#E54D4B", shirt: "#3A6DF0", hair: "#1E293B" },
  { bg: "#FEF1F1", skin: "#C68642", cap: "#3A6DF0", shirt: "#E54D4B", hair: "#172554" },
  { bg: "#EDF2FE", skin: "#5C3818", cap: "#E54D4B", shirt: "#1D4ED8", hair: "#0F172A" },
  { bg: "#FFF6F5", skin: "#A5693D", cap: "#1D4ED8", shirt: "#3A6DF0", hair: "#1E293B" },
  { bg: "#F4F7FE", skin: "#7A4924", cap: "#E54D4B", shirt: "#2563EB", hair: "#0F172A" },
  { bg: "#FEF1F1", skin: "#B87A4B", cap: "#E54D4B", shirt: "#1D4ED8", hair: "#1E293B" },
];

export function AvatarIllustration({
  index = 0,
  size = 56,
  className = "",
}: {
  index?: number;
  size?: number;
  className?: string;
}) {
  const c = AVATAR_CONFIGS[Math.abs(index) % AVATAR_CONFIGS.length];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="32" fill={c.bg} />
      {/* Shoulders / Overalls */}
      <path
        d="M12 64C12 50 20 44 32 44C44 44 52 50 52 64H12Z"
        fill={c.shirt}
      />
      {/* White tee collar */}
      <path d="M24 44L32 51L40 44H24Z" fill="#FFFFFF" />
      {/* Neck */}
      <rect x="27" y="36" width="10" height="9" rx="4" fill={c.skin} />
      {/* Head */}
      <circle cx="32" cy="27" r="12" fill={c.skin} />
      {/* Cap */}
      <path d="M20 24C20 16.5 25.4 12 32 12C38.6 12 44 16.5 44 24H20Z" fill={c.cap} />
      <rect x="18" y="22" width="28" height="4" rx="2" fill={c.cap} />
      {/* Friendly dot eyes & smile */}
      <circle cx="27.5" cy="28" r="1.5" fill="#1E293B" />
      <circle cx="36.5" cy="28" r="1.5" fill="#1E293B" />
      <path
        d="M28.5 32.5C29.5 34 34.5 34 35.5 32.5"
        stroke="#1E293B"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
