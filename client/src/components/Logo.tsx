import React from "react";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export default function Logo({
  className = "",
  showTagline = false,
}: LogoProps) {
  return (
    <div className={`flex flex-col items-start ${className}`}>
      {/* Logo with M icon and MAVYN text */}
      <div className="flex items-center gap-2">
        {/* M Circle Icon - SVG version of official logo */}
        <svg
          width="40"
          height="40"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="flex-shrink-0"
        >
          <circle
            cx="50"
            cy="50"
            r="48"
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
          />
          <path
            d="M30 65V35L42 50L50 40L58 50L70 35V65"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>

        {/* MAVYN Text */}
        <span className="text-2xl font-bold tracking-wider">MAVYN</span>
      </div>

      {/* Tagline */}
      {showTagline && (
        <span className="text-[10px] font-medium tracking-widest mt-1 ml-12 uppercase opacity-70">
          Empowering your vision, with our innovation
        </span>
      )}
    </div>
  );
}
