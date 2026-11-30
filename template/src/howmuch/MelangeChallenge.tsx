// HOW MUCH?! — launch of the December challenge "Melange" (1–31 Dec 2026), German first, English small. No voice.
// The challenge is configured in the app (app_settings.challenges, slug melange-2026-12): product coffee / variant
// cappuccino (labelled "Cappuccino / Melange" in the app), goal = 60 % of those prices up to date (added or confirmed
// in the last 90 days) by 31 Dec. Numbers come in as props (snapshot of 30 Nov 2026: 40 of 121 up to date = 33 %).
// The one action shown: photograph the menu, the app reads the prices (works without an account).
import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND, a, g, applyTheme, Theme } from "./brand";
import { Backdrop, Sfx } from "./PriceVideo";
import { Cup, Kinetic, Tag } from "./MotionIntro";
import { Chrome, EndCard, Shade, useFonts } from "./MapFilms";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const LEN = [90, 126, 126, 156, 96]; // frames per scene
const START = LEN.reduce<number[]>((acc, l, i) => [...acc, i === 0 ? 0 : acc[i - 1] + LEN[i - 1]], []);
const END_AT = START[4] + LEN[4];
export const MELANGE_FRAMES = END_AT + 105;

export type MelangeProps = { theme?: Theme; total: number; fresh: number; target: number; date: string };

// deterministic shuffle so the up-to-date dots are spread over the grid
const order = (n: number) => {
  const idx = Array.from({ length: n }, (_, i) => i);
  let s = 7;
  for (let i = n - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
};

const En: React.FC<{ text: string; top: number; rel: number }> = ({ text, top, rel }) => (
  <div style={{ position: "absolute", top, left: 80, width: 840, fontFamily: BRAND.heading, fontWeight: 500, fontSize: 34, color: BRAND.muted, opacity: interpolate(rel, [24, 36], [0, 1], clamp) }}>{text}</div>
);

export const MelangeChallenge: React.FC<MelangeProps> = ({ theme = "dark", total, fresh, target, date }) => {
  applyTheme(theme);
  useFonts();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const G = BRAND.green as string;
  const Y = BRAND.yellow as string;
  const P = BRAND.pink as string;
  const pct = Math.round((100 * fresh) / total);
  const idx = Math.max(0, START.filter((t) => f >= t).length - 1);
  const rel = f - START[idx];
  const inEnd = f >= END_AT;
  const sp = (fr: number, cfg = { damping: 12, stiffness: 180 }) => spring({ frame: fr, fps, config: cfg });

  const H: [string, number, string][] = [
    [`Was kostet eine|*Melange*|in deinem Bezirk?`, 104, "What does a Melange cost in your district?"],
    [`*${total}* Cafés.|Nur *${fresh}* Preise|sind aktuell.`, 104, `${total} cafés. Only ${fresh} prices are up to date.`],
    [`*Dezember-Challenge*:|${target} % bis Silvester.`, 96, `December challenge: ${target} % up to date by New Year's Eve.`],
    [`Im Kaffeehaus?|Foto von der Karte.|*20 Sekunden.*`, 98, "At a café? Snap the menu. The app reads the prices."],
    [`Ohne Konto.|*Gratis.*|Bis 31. Dezember.`, 104, "No account needed. Free. Until 31 December."],
  ];
  const headTop = 280;
  const subTop = (i: number) => headTop + H[i][0].split("|").length * H[i][1] * 1.06 + 14;

  const scene = (): React.ReactNode => {
    if (idx === 0) {
      const draw = interpolate(rel, [4, 34], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
      const tagIn = sp(rel - 28, { damping: 9, stiffness: 160 });
      const digits = rel < 70 ? `${(Math.floor(rel / 3) * 7) % 10},${(Math.floor(rel / 2) * 3) % 10}${(Math.floor(rel / 2) * 7) % 10} €` : "?,?? €";
      return (
        <>
          <div style={{ position: "absolute", left: 220, top: 820 }}><Cup draw={draw} size={300} /></div>
          <div style={{ position: "absolute", left: 520, top: 900, transform: `scale(${Math.min(1, tagIn)}) rotate(${-8 + 6 * Math.sin(rel / 9)}deg)`, transformOrigin: "10% 50%" }}>
            <Tag label={digits} col={Y} w={400} />
          </div>
        </>
      );
    }
    if (idx === 1) {
      const ord = order(total);
      const freshSet = new Set(ord.slice(0, fresh));
      const cols = 11;
      const step = 54;
      const x0 = 540 - ((cols - 1) * step) / 2;
      const light = interpolate(rel, [46, 76], [0, fresh], clamp);
      const lit = ord.slice(0, Math.floor(light));
      const litSet = new Set(lit);
      return (
        <>
          {Array.from({ length: total }, (_, i) => {
            const c = i % cols;
            const r = Math.floor(i / cols);
            const appear = interpolate(rel, [6 + (i / total) * 30, 14 + (i / total) * 30], [0, 1], clamp);
            const on = litSet.has(i) && freshSet.has(i);
            return (
              <div key={i} style={{ position: "absolute", left: x0 + c * step - 20, top: 740 + r * step - 19, width: 38, height: 38, borderRadius: 38, opacity: appear,
                background: on ? G : a(BRAND.muted as string, 0.28), boxShadow: on ? `0 0 16px ${g(G, 0.6)}` : "none", transform: `scale(${on ? 1.08 : 0.9})` }} />
            );
          })}
          <div style={{ position: "absolute", left: 80, width: 840, top: 1318, display: "flex", gap: 30, fontFamily: BRAND.heading, fontWeight: 700, fontSize: 30, opacity: interpolate(rel, [70, 82], [0, 1], clamp) }}>
            <span style={{ color: G }}>● aktuell · up to date</span>
            <span style={{ color: BRAND.muted }}>● älter als 90 Tage</span>
          </div>
        </>
      );
    }
    if (idx === 2) {
      const X0 = 100;
      const X1 = 980;
      const x = (p: number) => X0 + ((X1 - X0) * p) / 100;
      const fill = interpolate(rel, [16, 50], [0, pct], { ...clamp, easing: Easing.out(Easing.cubic) });
      const tgt = sp(rel - 56);
      return (
        <>
          <div style={{ position: "absolute", left: X0, top: 860, width: X1 - X0, height: 74, borderRadius: 74, background: a(BRAND.muted as string, 0.2), border: `3px solid ${a(BRAND.muted as string, 0.35)}` }} />
          <div style={{ position: "absolute", left: X0, top: 860, width: x(fill) - X0, height: 74, borderRadius: 74, background: `linear-gradient(90deg, ${a(G, 0.6)}, ${G})`, boxShadow: `0 0 30px ${g(G, 0.5)}` }} />
          <div style={{ position: "absolute", left: x(target) - 3, top: 820, width: 6, height: 154, background: Y, opacity: Math.min(1, tgt), boxShadow: `0 0 16px ${g(Y, 0.7)}` }} />
          <div style={{ position: "absolute", left: x(target) - 160, width: 320, top: 740, textAlign: "center", fontFamily: BRAND.mono, fontWeight: 700, fontSize: 40, color: Y, opacity: Math.min(1, tgt) }}>Ziel {target} %</div>
          <div style={{ position: "absolute", left: Math.max(X0, x(fill) - 160), width: 320, top: 960, textAlign: "center", fontFamily: BRAND.mono, fontWeight: 700, fontSize: 40, color: G, opacity: interpolate(rel, [20, 30], [0, 1], clamp) }}>Heute {Math.round(fill)} %</div>
          <div style={{ position: "absolute", left: 80, width: 840, top: 1110, fontFamily: BRAND.heading, fontWeight: 500, fontSize: 34, color: BRAND.text, opacity: interpolate(rel, [70, 82], [0, 1], clamp) }}>
            Jeder neue oder bestätigte Preis bringt den Balken nach vorne.
          </div>
        </>
      );
    }
    if (idx === 3) {
      const phoneIn = sp(rel - 4);
      const flash = interpolate(rel, [40, 44, 56], [0, 0.9, 0], clamp);
      const items = ["Melange", "Einspänner", "Verlängerter", "Cappuccino", "Heiße Schokolade", "Apfelstrudel"];
      const corner = (style: React.CSSProperties) => <div style={{ position: "absolute", width: 56, height: 56, borderColor: G, borderStyle: "solid", borderWidth: 0, ...style }} />;
      return (
        <div style={{ position: "absolute", left: 300, top: 724, width: 480, height: 556, transform: `translateY(${(1 - Math.min(1, phoneIn)) * 80}px)`, opacity: Math.min(1, phoneIn * 1.5) }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 56, border: `6px solid ${BRAND.text}`, background: a(BRAND.bg as string, 0.9) }} />
          <div style={{ position: "absolute", left: 46, right: 46, top: 56, bottom: 56, borderRadius: 14, background: "#f3ecdf", padding: "20px 28px", boxSizing: "border-box" }}>
            <div style={{ fontFamily: BRAND.heading, fontWeight: 700, fontSize: 30, color: "#2b2117", letterSpacing: 6, textAlign: "center", marginBottom: 16 }}>KAFFEEHAUS</div>
            {items.map((t, k) => {
              const ok = rel > 60 + k * 9;
              return (
                <div key={t} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: BRAND.heading, fontSize: 26, color: "#2b2117", padding: "7px 0", borderBottom: "2px dotted #c9b9a0" }}>
                  <span>{t}</span>
                  <span style={{ fontFamily: BRAND.mono, fontWeight: 700, color: ok ? "#0b8a4a" : "#8a7a64" }}>{ok ? "✓" : "?,??"}</span>
                </div>
              );
            })}
          </div>
          {/* viewfinder */}
          <div style={{ position: "absolute", left: 62, right: 62, top: 72, bottom: 72, opacity: interpolate(rel, [18, 28], [0, 1], clamp), transform: `scale(${interpolate(rel, [18, 40], [1.08, 1], clamp)})` }}>
            {corner({ left: 0, top: 0, borderLeftWidth: 7, borderTopWidth: 7, borderTopLeftRadius: 14 })}
            {corner({ right: 0, top: 0, borderRightWidth: 7, borderTopWidth: 7, borderTopRightRadius: 14 })}
            {corner({ left: 0, bottom: 0, borderLeftWidth: 7, borderBottomWidth: 7, borderBottomLeftRadius: 14 })}
            {corner({ right: 0, bottom: 0, borderRightWidth: 7, borderBottomWidth: 7, borderBottomRightRadius: 14 })}
          </div>
          <div style={{ position: "absolute", inset: 0, borderRadius: 56, background: "#ffffff", opacity: flash }} />
          <div style={{ position: "absolute", left: -60, right: -60, bottom: -66, textAlign: "center", fontFamily: BRAND.heading, fontWeight: 700, fontSize: 36, color: G, opacity: interpolate(rel, [110, 122], [0, 1], clamp) }}>
            Die App liest die Preise.
          </div>
        </div>
      );
    }
    // idx 4: the dates
    const card = sp(rel - 8);
    return (
      <div style={{ position: "absolute", left: 340, top: 800, width: 400, height: 420, borderRadius: 34, border: `5px solid ${G}`, background: BRAND.card as string,
        boxShadow: `0 0 40px ${g(G, 0.4)}`, transform: `scale(${0.7 + 0.3 * Math.min(1, card)})`, opacity: Math.min(1, card * 1.5), overflow: "hidden" }}>
        <div style={{ height: 110, background: G, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: BRAND.mono, fontWeight: 700, fontSize: 52, letterSpacing: 10, color: BRAND.bg as string }}>DEZ</div>
        <div style={{ textAlign: "center", fontFamily: BRAND.heading, fontWeight: 700, fontSize: 130, color: BRAND.text, marginTop: 40, letterSpacing: -4 }}>1–31</div>
        <div style={{ textAlign: "center", fontFamily: BRAND.mono, fontWeight: 500, fontSize: 28, color: BRAND.muted, marginTop: 10 }}>WIEN · 2026</div>
      </div>
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.bg }}>
      <Backdrop />
      <Sfx at={START[0] + 4} src="maximize_006" volume={0.22} />
      <Sfx at={START[0] + 30} src="pluck_001" volume={0.26} />
      <Sfx at={START[1] + 8} src="tick_001" volume={0.2} />
      <Sfx at={START[1] + 48} src="powerUp2" volume={0.22} />
      <Sfx at={START[2] + 16} src="switch_002" volume={0.24} />
      <Sfx at={START[2] + 56} src="impactPlate_heavy_001" volume={0.24} />
      <Sfx at={START[3] + 40} src="glitch_002" volume={0.2} />
      {[0, 1, 2, 3, 4, 5].map((k) => <Sfx key={k} at={START[3] + 60 + k * 9} src="tick_002" volume={0.18} />)}
      <Sfx at={START[4] + 8} src="confirmation_002" volume={0.26} />
      <Sfx at={END_AT + 4} src="glitch_002" volume={0.26} />
      <Sfx at={END_AT + 12} src="confirmation_002" volume={0.3} />

      {!inEnd && scene()}
      {!inEnd && <Shade />}
      {!inEnd && (
        <>
          <Kinetic text={H[idx][0]} rel={rel - 4} frames={40} size={H[idx][1]} accent={G} top={headTop} />
          <En text={H[idx][2]} top={subTop(idx)} rel={rel} />
        </>
      )}
      <EndCard f={f} endAt={END_AT} line="Melange-Challenge" sub="1.–31. Dezember · howmuch.live/challenge" seed="mc" />
      <Chrome f={f} total={MELANGE_FRAMES} inEnd={inEnd} left="HOW MUCH?! · MELANGE-CHALLENGE"
        footer={`Melange = Preis „Cappuccino / Melange“ auf howmuch.live · aktuell = in den letzten 90 Tagen eingetragen oder bestätigt · Stand ${date}`} />
    </AbsoluteFill>
  );
};
