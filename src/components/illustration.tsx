import Image from "next/image";
import { illustrations } from "@/lib/illustrations";

export function Illustration({
  name,
  preload = false,
}: {
  name: keyof typeof illustrations;
  preload?: boolean;
}) {
  const src = "/" + name + ".webp";
  const { width, height, alt } = illustrations[name];
  return (
    <a
      className="illustration"
      href={src}
      target="_blank"
      rel="noopener"
      title="Open full-size illustration"
    >
      <Image
        src={src}
        width={width}
        height={height}
        alt={alt}
        preload={preload}
        unoptimized
      />
    </a>
  );
}
