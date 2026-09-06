"use client";

import { useRef } from "react";
import type { PointerEvent } from "react";
import { FloatingAsset } from "@/src/components/visuals/FloatingAsset";

const heroAssets = [
  {
    src: "/visuals/hero/manuscript-clean.webp",
    className: "hero-asset hero-asset-manuscript",
    width: 1254,
    height: 1254,
    duration: 10.2,
    delay: 0.6,
    amplitude: 6,
    rotation: -0.45,
    depth: -0.1,
  },
  {
    src: "/visuals/shared/laptop-analytics-clean.webp",
    className: "hero-asset hero-asset-laptop",
    width: 1402,
    height: 1122,
    duration: 9.4,
    delay: 0.25,
    amplitude: 5,
    rotation: 0.5,
    depth: 0.28,
  },
  {
    src: "/visuals/hero/books-cap-3d.webp",
    className: "hero-asset hero-asset-books-cap",
    width: 1254,
    height: 1254,
    duration: 11,
    delay: 0,
    amplitude: 7,
    rotation: -0.5,
    depth: 0.2,
  },
  {
    src: "/visuals/hero/open-book-clean.webp",
    className: "hero-asset hero-asset-open-book",
    width: 1402,
    height: 1122,
    duration: 10.8,
    delay: 0.5,
    amplitude: 6,
    rotation: 0.35,
    depth: 0.1,
    priority: true,
    sizes: "(max-width: 768px) 94vw, 45vw",
  },
  {
    src: "/visuals/analysis/regression-card-3d.webp",
    className: "hero-asset hero-asset-data-card",
    width: 1402,
    height: 1122,
    duration: 8.2,
    delay: 1.1,
    amplitude: 5,
    rotation: -0.45,
    depth: 0.45,
  },
  {
    src: "/visuals/hero/pen-clean.webp",
    className: "hero-asset hero-asset-pen",
    width: 1254,
    height: 1254,
    duration: 7.6,
    delay: 0.4,
    amplitude: 5,
    rotation: 0.5,
    depth: 0.55,
  },
  {
    src: "/visuals/hero/magnifier-clean.webp",
    className: "hero-asset hero-asset-magnifier",
    width: 1402,
    height: 1122,
    duration: 9.8,
    delay: 0.9,
    amplitude: 7,
    rotation: 0.35,
    depth: 0.72,
  },
];

export function HeroVisualScene() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });

  function applyPointerDepth() {
    const scene = sceneRef.current;
    if (!scene) return;

    scene.style.setProperty("--scene-x", `${targetRef.current.x}px`);
    scene.style.setProperty("--scene-y", `${targetRef.current.y}px`);
    frameRef.current = null;
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = event.currentTarget.getBoundingClientRect();
    targetRef.current = {
      x: ((event.clientX - rect.left) / rect.width - 0.5) * 12,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * 10,
    };

    if (frameRef.current === null) {
      frameRef.current = window.requestAnimationFrame(applyPointerDepth);
    }
  }

  function resetPointerDepth() {
    targetRef.current = { x: 0, y: 0 };
    if (frameRef.current === null) {
      frameRef.current = window.requestAnimationFrame(applyPointerDepth);
    }
  }

  return (
    <div
      ref={sceneRef}
      className="hero-world hero-art-scene"
      aria-hidden="true"
      onPointerMove={onPointerMove}
      onPointerLeave={resetPointerDepth}
    >
      <span className="scene-grid" />
      <span className="scene-atmosphere scene-atmosphere-one" />
      <span className="scene-atmosphere scene-atmosphere-two" />
      {heroAssets.map((asset) => (
        <FloatingAsset key={asset.src} {...asset} />
      ))}
    </div>
  );
}
