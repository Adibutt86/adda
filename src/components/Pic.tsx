import type { Img } from "@/data/company";

// Photographs are pre-sized WebP files (see public/assets/img/projects):
// a full size and a half size, chosen by the browser through srcset.
export default function Pic({
  image,
  sizes,
  eager = false,
  className,
}: {
  image: Img;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  const base = `/assets/img/projects/${image.name}`;
  return (
    <img
      className={className}
      src={`${base}.webp`}
      srcSet={`${base}-s.webp ${image.sw}w, ${base}.webp ${image.w}w`}
      sizes={sizes}
      width={image.w}
      height={image.h}
      alt={image.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={eager ? "high" : undefined}
    />
  );
}
