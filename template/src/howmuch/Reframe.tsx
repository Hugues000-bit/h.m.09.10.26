// HOW MUCH?! — puts every video inside the area phones really show (25 Nov 2026).
// The templates were laid out top-heavy and left-aligned (text from x=80, header at y=170): on recent iPhones the
// apps crop ~90 px on each side, the top bar covers the header and the profile grid cuts the top.
// Here the whole frame is scaled to 88 % and centred a little lower, over a full-bleed backdrop; the edges of the
// scaled frame are feathered so no seam shows. One wrapper for all templates: nothing inside them changes.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND, applyTheme, Theme } from "./brand";
import { Backdrop } from "./PriceVideo";

export const REFRAME = { s: 0.88, cx: 540, cy: 840, nx: 540, ny: 930 };
const TX = REFRAME.nx - REFRAME.s * REFRAME.cx;
const TY = REFRAME.ny - REFRAME.s * REFRAME.cy;
const FEATHER = 64; // px, in the frame before scaling
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const edges = (dir: string) => `linear-gradient(${dir}, transparent 0px, black ${FEATHER}px, black calc(100% - ${FEATHER}px), transparent 100%)`;
const MASK = `${edges("to right")}, ${edges("to bottom")}`;

const cache = new WeakMap<object, React.FC<any>>();
export const reframe = <P extends object>(Component: React.ComponentType<P>): React.FC<P> => {
  const hit = cache.get(Component as object);
  if (hit) return hit as React.FC<P>;
  const Framed: React.FC<P> = (props) => {
    const p = props as { theme?: Theme; copy?: { theme?: Theme } };
    applyTheme(p.theme ?? p.copy?.theme ?? "dark");
    const f = useCurrentFrame();
    const { durationInFrames } = useVideoConfig();
    return (
      <AbsoluteFill style={{ backgroundColor: BRAND.bg }}>
        <Backdrop />
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1080,
            height: 1920,
            overflow: "hidden",
            transformOrigin: "0 0",
            transform: `translate(${TX}px, ${TY}px) scale(${REFRAME.s})`,
            maskImage: MASK,
            WebkitMaskImage: MASK,
            maskComposite: "intersect",
            WebkitMaskComposite: "source-in",
          } as React.CSSProperties}
        >
          <Component {...props} />
        </div>
        {/* the templates fade to the background at the very end: do it full-frame too */}
        <AbsoluteFill style={{ backgroundColor: BRAND.bg, opacity: interpolate(f, [durationInFrames - 9, durationInFrames - 1], [0, 1], clamp), pointerEvents: "none" }} />
      </AbsoluteFill>
    );
  };
  cache.set(Component as object, Framed);
  return Framed;
};
