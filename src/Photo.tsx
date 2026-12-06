import { useState } from "react";
import { ImageOff } from "lucide-react";
export type PhotoData = {
  src: string;
  small?: string;
  width: number;
  smallWidth?: number;
  alt: string;
  label: string;
  category: string;
};
export function Photo({
  photo,
  eager = false,
  sizes = "100vw",
  className = "",
}: {
  photo: PhotoData;
  eager?: boolean;
  sizes?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState("");
  if (failed === photo.src)
    return (
      <span
        className={"fallback " + className}
        role="img"
        aria-label={photo.alt}
      >
        <ImageOff />
        {photo.label}
      </span>
    );
  return (
    <img
      className={className}
      src={photo.src}
      srcSet={
        photo.small
          ? photo.small +
            " " +
            photo.smallWidth +
            "w, " +
            photo.src +
            " " +
            photo.width +
            "w"
          : undefined
      }
      sizes={sizes}
      alt={photo.alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      onError={() => setFailed(photo.src)}
    />
  );
}
