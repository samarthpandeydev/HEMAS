"use client";

import { useEffect, useRef } from "react";

type Shot = { src: string; label: string; mark?: boolean };

const shots: Shot[] = [
  { src: "/media/tile-hinge.jpg", label: "Hinge seat" },
  { src: "/media/tile-screws.jpg", label: "Screw sort" },
  { src: "/media/tile-linen.jpg", label: "Fold, left over right" },
  { src: "/media/tile-cable.jpg", label: "Cable home" },
  { src: "/media/cover-saffron.jpg", label: "SMRITI", mark: true },
  { src: "/media/tile-plates.jpg", label: "Plate stack" },
  { src: "/media/tile-cell.jpg", label: "Cell insert" },
  { src: "/media/tile-fleet.jpg", label: "Three bodies, one memory" },
  { src: "/media/tile-wipe.jpg", label: "Wipe, after the pour" },
  { src: "/media/tile-pour.jpg", label: "Pour" },
  { src: "/media/tile-workshop.jpg", label: "Cell manners" },
];

type Box = { x: number; y: number; w: number; h: number; r: number; hidden: boolean };

const SCALE = 0.5;
const BOX_COUNT = 6;
const STEP = 16000;

function groupOffset(width: number) {
  if (width < 768) return -45;
  if (width <= 1023) return -200;
  if (width <= 1324) return -150;
  return -31;
}

function place(stageWidth: number, stageHeight: number, elapsed: number, viewport: number): Box[] {
  const count = shots.length;
  const cycle = elapsed / STEP;
  const step = Math.floor(cycle);
  const phase = cycle - step;
  const largest = (stageWidth * (1 - SCALE)) / (1 - SCALE ** BOX_COUNT);
  const growth = SCALE ** -phase;
  const aspect = 16 / 9;
  const gap = 8;
  const entry = phase * phase * (3 - 2 * phase);
  let x = -gap * (1.5 / 4) * (1 - entry) + groupOffset(viewport);
  let anchor = stageHeight - 16;
  const boxes: Box[] = shots.map(() => ({ x: 0, y: 0, w: 0, h: 0, r: 4, hidden: true }));

  for (let slot = BOX_COUNT; slot > BOX_COUNT - count; slot -= 1) {
    if (slot < 0 && x >= stageWidth) break;
    const width =
      slot === BOX_COUNT
        ? largest * SCALE ** (BOX_COUNT - 1) * entry
        : largest * SCALE ** slot * growth;
    const height = width / aspect;
    const y = anchor;
    const index = ((step + slot) % count + count) % count;
    const progress = Math.min(1, width / (stageWidth * 0.15));
    const eased = progress * progress * (3 - 2 * progress);
    const radius = Math.min(1.5 + 2.5 * eased, width / 2, height / 2);
    const shown = Math.min(stageHeight, y + height) - Math.max(0, y);
    const visible = width > 2 && shown > 24 && shown > height * 0.22;
    boxes[index] = { x, y, w: Math.max(0, width), h: Math.max(0, height), r: radius, hidden: !visible };
    x += width + (gap * (1.5 + 2.5 * eased)) / 4;
    anchor -= height;
  }

  return boxes;
}

export function Mosaic({ slogan }: { slogan: string }) {
  const root = useRef<HTMLDivElement>(null);
  const tiles = useRef<Array<HTMLDivElement | null>>([]);
  const elapsed = useRef(0);
  const speed = useRef(1);
  const last = useRef(0);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    let frame = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) speed.current = 0.25;

    const tick = (now: number) => {
      if (!last.current) last.current = now;
      const dt = Math.min(48, now - last.current);
      last.current = now;
      if (!drag.current) elapsed.current += dt * speed.current;
      const rect = node.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const boxes = place(rect.width, rect.height, elapsed.current, window.innerWidth);
        boxes.forEach((box, index) => {
          const tile = tiles.current[index];
          if (!tile) return;
          tile.style.width = `${box.w}px`;
          tile.style.height = `${box.h}px`;
          tile.style.transform = `translate3d(${box.x}px, ${box.y}px, 0)`;
          tile.style.borderRadius = `${box.r}px`;
          tile.style.visibility = box.hidden ? "hidden" : "visible";
        });
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      ref={root}
      className="cr-mosaic"
      onPointerEnter={() => {
        speed.current = 0;
      }}
      onPointerLeave={() => {
        speed.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.25 : 1;
        drag.current = null;
      }}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        drag.current = { x: event.clientX, moved: false };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!drag.current) return;
        const dx = event.clientX - drag.current.x;
        if (Math.abs(dx) > 2) drag.current.moved = true;
        drag.current.x = event.clientX;
        const width = root.current?.getBoundingClientRect().width || 1;
        elapsed.current += (dx / Math.max(1, width / 2)) * STEP;
      }}
      onPointerUp={() => {
        drag.current = null;
      }}
    >
      {shots.map((shot, index) => (
        <div
          key={shot.src + shot.label}
          ref={(node) => {
            tiles.current[index] = node;
          }}
          className={`cr-tile${shot.mark ? " is-mark" : ""}`}
          style={{ visibility: "hidden" }}
        >
          <img src={shot.src} alt="" draggable={false} />
          {shot.mark ? <span className="cr-tile-label">SMRITI</span> : <span className="cr-tile-cap">{shot.label}</span>}
        </div>
      ))}
      <p className="cr-slogan">{slogan}</p>
    </div>
  );
}
