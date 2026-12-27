import { useState } from "react";
import { Building2, Compass, UtensilsCrossed } from "lucide-react";
import { UniqueCardArt } from "./UniqueCardArt";

interface AppImageProps {
  src?: string;
  visualKey?: string;
  alt: string;
  className?: string;
  fallbackType?: "room" | "hostel" | "tiffin" | "place";
}

export function AppImage({
  src,
  visualKey,
  alt,
  className = "",
  fallbackType = "place",
}: AppImageProps) {
  const [failed, setFailed] = useState(false);

  if ((!src || failed) && visualKey) {
    return <UniqueCardArt visualKey={visualKey} label={alt} className={className} />;
  }

  if (!src || failed) {
    const Icon =
      fallbackType === "tiffin"
        ? UtensilsCrossed
        : fallbackType === "place"
        ? Compass
        : Building2;

    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EBF3FB] via-[#F4F8FC] to-[#DCEAF8] text-[#1D63DC]/70 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Icon className="w-8 h-8 mb-2 stroke-[1.5]" />
        <span className="text-xs font-medium text-[#0F2942]/70 line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
      loading="lazy"
    />
  );
}
