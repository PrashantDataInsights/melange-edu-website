import Image from "next/image";
import type { CSSProperties } from "react";

type FloatingAssetProps = {
  src: string;
  alt?: string;
  width: number;
  height: number;
  className: string;
  duration?: number;
  delay?: number;
  amplitude?: number;
  rotation?: number;
  depth?: number;
  sizes?: string;
  priority?: boolean;
};

export function FloatingAsset({
  src,
  alt = "",
  width,
  height,
  className,
  duration = 8,
  delay = 0,
  amplitude = 8,
  rotation = 0.6,
  depth = 0,
  sizes = "20vw",
  priority = false,
}: FloatingAssetProps) {
  const style = {
    "--float-duration": `${duration}s`,
    "--float-delay": `${delay}s`,
    "--float-amplitude": `${amplitude}px`,
    "--float-rotation": `${rotation}deg`,
    "--parallax-depth": depth,
  } as CSSProperties;

  return (
    <div className={`floating-asset ${className}`} style={style}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        aria-hidden="true"
        draggable={false}
      />
    </div>
  );
}
