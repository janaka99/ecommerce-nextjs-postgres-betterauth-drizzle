import Link from "next/link";
import React from "react";

export function DesktopLogo({ size = "lg" }: { size?: "sm" | "md" | "lg" }) {
  return (
    <Link href="/" className="flex items-center space-x-2">
      <span
        className={`text-2xl font-serif font-bold ${
          size === "sm" ? "text-lg" : size === "md" ? "text-xl" : "text-2xl"
        }`}
      >
        OFFGRID
      </span>
    </Link>
  );
}

export function MobileLogo() {
  return (
    <Link href="/" className="flex items-center space-x-2">
      <span className="text-2xl font-serif font-bold">OFFGRID</span>
    </Link>
  );
}
