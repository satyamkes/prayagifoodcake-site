import { Camera } from "lucide-react";

interface ImagePlaceholderProps {
  imageUrl?: string | null;
  alt: string;
  label: string;
  hint?: string;
  aspectClass?: string;
  objectPositionClass?: string;
  className?: string;
}

export function ImagePlaceholder({
  imageUrl,
  alt,
  label,
  hint = "Upload via Admin Panel (Cloudinary / S3)",
  aspectClass = "aspect-[4/3]",
  objectPositionClass = "object-center",
  className = "",
}: ImagePlaceholderProps) {
  if (imageUrl) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border border-gold/30 bg-cream-dark dark:border-gold/20 dark:bg-[#2A1B1F] ${aspectClass} ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={alt}
          className={`h-full w-full object-cover ${objectPositionClass} transition-transform duration-500 hover:scale-[1.03]`}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-gold/60 bg-gradient-to-br from-cream-light via-cream-dark/70 to-[#EAD7BE] p-6 text-center dark:border-gold/35 dark:from-[#24171B] dark:via-[#2C1C21] dark:to-[#1B1114] ${aspectClass} ${className}`}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-cream/90 text-maroon shadow-sm dark:border-gold/35 dark:bg-[#160E10] dark:text-gold-light">
        <Camera className="h-5 w-5" />
      </div>
      <p className="mt-3 font-serif text-base font-semibold text-maroon dark:text-gold-light">
        {label}
      </p>
      <p className="mt-1 max-w-[220px] text-xs text-espresso-deep/70 dark:text-[#F4E8D8]/70">
        {hint}
      </p>
    </div>
  );
}
