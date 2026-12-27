import { useId } from "react";
import { Handshake } from "lucide-react";
import type { Language } from "../types";
import { getTranslations } from "../i18n/translations";

interface BrandLogoProps {
  lang: Language;
  size?: "sm" | "md";
}

/**
 * Clear two-tone Handshake icon (size 28px, strokeWidth 2.2) inside a soft
 * rounded-square light-blue/teal gradient badge beside the Yaar Madadgar wordmark.
 */
export function BrandLogo({ lang, size = "md" }: BrandLogoProps) {
  const t = getTranslations(lang);
  const gradientId = useId().replace(/:/g, "");
  const textSize = size === "sm" ? "text-lg" : "text-xl";

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span
        className="inline-flex items-center justify-center shrink-0 w-10 h-10 rounded-xl border border-[#CBE4F0] shadow-sm"
        style={{
          background: "linear-gradient(135deg, #E3F2FD 0%, #E0F2F1 100%)",
        }}
        aria-hidden="true"
      >
        <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1565C0" />
              <stop offset="100%" stopColor="#00897B" />
            </linearGradient>
          </defs>
        </svg>
        <Handshake
          size={28}
          strokeWidth={2.2}
          stroke={`url(#${gradientId})`}
          className="w-7 h-7 shrink-0"
        />
      </span>
      <span className={`font-display ${textSize} font-extrabold tracking-tight leading-none`}>
        <span style={{ color: "#1565C0" }}>{t.brandPart1}</span>{" "}
        <span style={{ color: "#00897B" }}>{t.brandPart2}</span>
      </span>
    </span>
  );
}
