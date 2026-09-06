"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { PointerEvent } from "react";
import type { University } from "@/src/data/universities";

type UniversityMarqueeProps = {
  universities: University[];
};

export function UniversityLogoMarquee({ universities }: UniversityMarqueeProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0 });
  const [dragging, setDragging] = useState(false);
  const repeatedUniversities = [...universities, ...universities];

  function stopDragging(pointerId?: number) {
    dragRef.current.active = false;
    setDragging(false);

    if (pointerId !== undefined && railRef.current?.hasPointerCapture(pointerId)) {
      railRef.current.releasePointerCapture(pointerId);
    }
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    const rail = railRef.current;
    if (!rail) return;

    dragRef.current = {
      active: true,
      startX: event.clientX,
      scrollLeft: rail.scrollLeft,
    };
    setDragging(true);
    rail.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const rail = railRef.current;
    if (!rail || !dragRef.current.active) return;

    rail.scrollLeft = dragRef.current.scrollLeft - (event.clientX - dragRef.current.startX);
  }

  return (
    <div
      ref={railRef}
      className={`university-marquee ${dragging ? "university-marquee-dragging" : ""}`}
      aria-label="Australian university showcase"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={(event) => stopDragging(event.pointerId)}
      onPointerCancel={(event) => stopDragging(event.pointerId)}
      onPointerLeave={() => stopDragging()}
    >
      <div className="university-track" aria-hidden={dragging ? undefined : "true"}>
        {repeatedUniversities.map((university, index) => (
          <figure className="university-tile" key={`${university.name}-${index}`}>
            <span className="university-logo-frame">
              <Image
                src={university.logo}
                alt={`${university.name} logo`}
                width={72}
                height={72}
                sizes="72px"
                draggable={false}
              />
            </span>
            <figcaption>{university.name}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

export { UniversityLogoMarquee as UniversityMarquee };
