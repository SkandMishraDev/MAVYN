import React from "react";

interface NavBadgeProps {
  number: number;
  className?: string;
}

const badgeColors: Record<number, string> = {
  1: "bg-teal-500",
  2: "bg-blue-500",
  3: "bg-orange-500",
  4: "bg-pink-500",
  5: "bg-blue-500",
  6: "bg-cyan-500",
  7: "bg-gray-800",
};

export default function NavBadge({ number, className = "" }: NavBadgeProps) {
  const colorClass = badgeColors[number] || "bg-gray-500";

  return (
    <span
      className={`inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white rounded ${colorClass} ${className}`}
    >
      {number}
    </span>
  );
}
