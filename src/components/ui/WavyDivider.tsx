import React from "react";

export function WavyDivider({
  fill = "#EDF2FE",
  flip = false,
}: {
  fill?: string;
  flip?: boolean;
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-none select-none ${
        flip ? "rotate-180" : ""
      }`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className="w-full h-7 sm:h-11 block"
      >
        <path
          d="M0,28 C60,52 120,4 180,28 C240,52 300,4 360,28 C420,52 480,4 540,28 C600,52 660,4 720,28 C780,52 840,4 900,28 C960,52 1020,4 1080,28 C1140,52 1200,4 1260,28 C1320,52 1380,4 1440,28 L1440,56 L0,56 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
