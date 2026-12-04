import React from "react";

interface BrandLogoProps {
  size?: "sm" | "md";
}

export default function BrandLogo({ size = "md" }: BrandLogoProps) {
  const dims =
    size === "sm"
      ? "w-10 h-10"
      : "w-12 h-12 sm:w-14 sm:h-14";

  return (
    <img
      src="/images/arianeel-logo.png"
      alt="لوگوی گروه توسعه آریانیل"
      className={`${dims} object-contain shrink-0 mix-blend-lighten transition-transform duration-300 group-hover:scale-105`}
    />
  );
}
