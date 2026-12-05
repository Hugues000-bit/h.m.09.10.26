// HOW MUCH?! — "Was kostet ein Liter?" (Dec 2026). Light theme, German first, English small, no voice.
// One measuring jug, filled three times: tap water (public figure from Stadt Wien), energy drink (4 cans of 250 ml,
// highest real price), espresso (~33 cups of ~30 ml, highest real price). Each step shows the litre price up to
// the highest real price and the "ab" price from the lowest. Then a three-bar recap and the ask on the site.
// No average, no venue named. All numbers come in as props.
import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND, a, g, applyTheme, Theme } from "./brand";
import { Backdrop, Sfx } from "./PriceVideo";
import { Kinetic } from "./MotionIntro";
import { Chrome, EndCard, useFonts } from "./MapFilms";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const LEN = [66, 96, 126, 150, 102]; // hook, water, energy, espresso, recap
const START = LEN.reduce<number[]>((acc, l, i) => [...acc, i === 0 ? 0 : acc[i - 1] + LEN[i - 1]], []);
const END_AT = START[4] + LEN[4];
export const LITER_FRAMES = END_AT + 96;

export type LiterProps = {
  theme?: Theme; date: string;
  water: number; // € per litre, public figure
  canLo: number; canHi: number; canN: number; canMl: number;
  espLo: number; espHi: number; espN: number; espMl: number;
};

const eu = (v: number, d = 2) => v.toFixed(d).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");

const Tap: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 200 200">
    <rect x="20" y="40" width="34" height="60" rx="8" fill="#B8C2CC" />
    <rect x="50" y="56" width="96" height="30" rx="12" fill="#C9D2DA" />
    <rect x="124" y="56" width="30" height="62" rx="10" fill="#C9D2DA" />
    <rect x="86" y="34" width="26" height="24" rx="6" fill="#9AA6B2" />
    <rect x="70" y="24" width="58" height="14" rx="7" fill="#2BA36B" />
    <path d="M139 124 C 132 140, 132 150, 139 156 C 146 150, 146 140, 139 124 Z" fill="#7CC4F0" />
  </svg>
);
const Can: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s * 0.55} height={s} viewBox="0 0 110 200">
    <rect x="10" y="20" width="90" height="170" rx="16" fill="#2B3A55" />
    <rect x="10" y="70" width="90" height="66" fill="#E61A80" />
    <path d="M44 126 L64 84 L60 108 L80 108 L58 150 L62 122 Z" fill="#FFD91A" />
    <ellipse cx="55" cy="22" rx="44" ry="9" fill="#C9CED6" stroke="#8D95A3" strokeWidth="2" />
    <rect x="18" y="30" width="10" height="150" rx="5" fill="#FFFFFF" opacity="0.18" />
  </svg>
);
const MiniCup: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <ellipse cx="48" cy="84" rx="38" ry="7" fill="#FFFFFF" stroke="#CFCFCF" strokeWidth="3" />
    <path d="M76 44 C 92 44, 92 70, 74 70" fill="none" stroke="#CFCFCF" strokeWidth="5" />
    <path d="M18 34 L78 34 L70 80 L26 80 Z" fill="#FFFFFF" stroke="#CFCFCF" strokeWidth="3" strokeLinejoin="round" />
    <ellipse cx="48" cy="36" rx="28" ry="5" fill="#4A2A14" />
  </svg>
);

// measuring jug, liquid level 0..1
const Jug: React.FC<{ level: number; liquid: string; top?: string; w: number; h: number }> = ({ level, liquid, top, w, h }) => {
  const ix = 30, iy = 40, iw = 200, ih = 300; // inner box in a 300x360 viewBox
  const ly = iy + ih * (1 - Math.max(0, Math.min(1, level)));
  return (
    <svg width={w} height={h} viewBox="0 0 300 360">
      <defs><clipPath id="jugclip"><path d={`M${ix} ${iy} L${ix + iw} ${iy} L${ix + iw - 10} ${iy + ih} L${ix + 10} ${iy + ih} Z`} /></clipPath></defs>
      <path d={`M${ix + iw} 80 C 290 80, 290 250, ${ix + iw - 8} 250`} fill="none" stroke="#C3CCD6" strokeWidth="16" />
      <g clipPath="url(#jugclip)">
        <rect x={ix} y={ly} width={iw} height={iy + ih - ly + 2} fill={liquid} />
        {top && level > 0.02 && <rect x={ix} y={ly} width={iw} height={10} fill={top} />}
        <rect x={ix} y={ly} width={iw} height={4} fill="#FFFFFF" opacity={0.35} />
      </g>
      <path d={`M${ix} ${iy} L${ix + iw} ${iy} L${ix + iw - 10} ${iy + ih} L${ix + 10} ${iy + ih} Z`} fill={a("#FFFFFF", 0.18)} stroke="#AEB8C4" strokeWidth="6" strokeLinejoin="round" />
      <path d={`M${ix - 6} ${iy} L${ix + 18} ${iy - 16}`} stroke="#AEB8C4" strokeWidth="6" strokeLinecap="round" />
      {[0.25, 0.5, 0.75, 1].map((m) => {
        const y = iy + ih * (1 - m);
        return (
          <g key={m}>
            <line x1={ix + 14} y1={y} x2={ix + (m === 0.5 || m === 1 ? 58 : 40)} y2={y} stroke="#7F8B97" strokeWidth="4" />
            <text x={ix + 66} y={y + 8} fontFamily="JetBrains Mono" fontWeight="700" fontSize="22" fill="#7F8B97">{m === 1 ? "1 L" : m === 0.5 ? "0,5" : ""}</text>
          </g>
        );
      })}
      <rect x={ix + iw - 40} y={iy + 20} width="12" height={ih - 60} rx="6" fill="#FFFFFF" opacity="0.4" />
    </svg>
  );
};

export const ProLiter: React.FC<LiterProps> = ({ theme = "light", date, water, canLo, canHi, canN, canMl, espLo, espHi, espN, espMl }) => {
  applyTheme(theme);
  useFonts();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const G = BRAND.green as string;
  const P = BRAND.pink as string;
  const idx = Math.max(0, START.filter((t) => f >= t).length - 1);
  const rel = f - START[idx];
  const inEnd = f >= END_AT;
  const sp = (fr: number, cfg = { damping: 12, stiffness: 180 }) => spring({ frame: fr, fps, config: cfg });

  const cans = Math.round(1000 / canMl); // 4
  const cups = Math.round(1000 / espMl); // 33
  const canL = (canHi * 1000) / canMl;
  const canLoL = (canLo * 1000) / canMl;
  const espL = (espHi * 1000) / espMl;
  const espLoL = (espLo * 1000) / espMl;

  const heads = [
    { text: "Was kostet|*ein Liter*?", size: 104, en: "What does one litre cost in Vienna?" },
    { text: "Leitungswasser:|*0,3 Cent*.", size: 96, en: "Tap water: about 0.3 cents a litre, says the city." },
    { text: `Energy Drink:|bis *${eu(canL, 0)} €*.`, size: 96, en: `${cans} cans × ${eu(canHi)} €. The cheapest: ${eu(canLoL)} € a litre.` },
    { text: `Espresso:|bis *${eu(espL, 0)} €*.`, size: 96, en: `${cups} espressos × ${eu(espHi)} € (about ${espMl} ml each). From ${eu(espLoL, 0)} € a litre.` },
    { text: "Pro Liter gewinnt|der *Espresso*.", size: 96, en: "Per litre, espresso beats them both." },
  ];
  const head = heads[idx];
  const headTop = 268;
  const subTop = headTop + head.text.split("|").length * head.size * 1.05 + 12;

  // jug level and colour per step
  const fill = (from: number, to: number, a0: number, a1: number) => interpolate(rel, [a0, a1], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  let level = 0, liquid = "#9FD3F5", topC: string | undefined;
  if (idx === 1) { level = fill(0, 1, 10, 60); liquid = "#A8DAF7"; }
  if (idx === 2) {
    level = rel < 8 ? interpolate(rel, [0, 8], [1, 0], clamp) : interpolate(rel, [14, 14 + cans * 14], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
    liquid = rel < 8 ? "#A8DAF7" : "#D7E64A";
  }
  if (idx === 3) {
    level = rel < 8 ? interpolate(rel, [0, 8], [1, 0], clamp) : fill(0, 1, 12, 12 + cups * 2 + 10);
    liquid = rel < 8 ? "#D7E64A" : "#4A2A14";
    topC = rel < 8 ? undefined : "#C69C6D";
  }

  // litre counter
  const count = (to: number, a0: number, a1: number) => interpolate(rel, [a0, a1], [0, to], { ...clamp, easing: Easing.out(Easing.cubic) });
  const counter = idx === 1 ? { v: water, d: 3, col: "#2E8FD0", lo: "≈ 0,3 Cent · Stadt Wien" }
    : idx === 2 ? { v: count(canL, 14, 14 + cans * 14 + 6), d: 2, col: P, lo: `ab ${eu(canLoL)} €` }
    : idx === 3 ? { v: count(espL, 12, 12 + cups * 2 + 10), d: 2, col: P, lo: `ab ${eu(espLoL)} €` } : null;

  const sceneIn = sp(rel - 2, { damping: 14, stiffness: 160 });
  const showJug = !inEnd && idx >= 0 && idx <= 3;
  const jugIn = idx === 0 ? sp(f - 10, { damping: 13, stiffness: 150 }) : 1;

  const Right = () => {
    if (!counter) return null;
    const op = Math.min(1, sceneIn * 1.5);
    return (
      <div style={{ position: "absolute", left: 520, top: 650, width: 480, opacity: op }}>
        <div style={{ fontFamily: BRAND.mono, fontWeight: 700, fontSize: 26, letterSpacing: 4, color: BRAND.muted }}>PRO LITER · PER LITRE</div>
        <div style={{ fontFamily: BRAND.mono, fontWeight: 700, fontSize: counter.v >= 100 ? 104 : 112, letterSpacing: -5, color: counter.col, lineHeight: 1.05, marginTop: 6, textShadow: `0 0 22px ${g(counter.col, 0.3)}`, whiteSpace: "nowrap" }}>
          {idx === 1 ? "0,003 €" : `${eu(counter.v)} €`}
        </div>
        <div style={{ fontFamily: BRAND.mono, fontWeight: 500, fontSize: 28, color: BRAND.muted, marginTop: 8 }}>{counter.lo}</div>
        <div style={{ marginTop: 30, display: "flex", flexWrap: "wrap", gap: idx === 3 ? 4 : 14, width: idx === 3 ? 440 : 460 }}>
          {idx === 1 && <div style={{ transform: `scale(${Math.min(1, sp(rel - 6))})` }}><Tap s={230} /></div>}
          {idx === 2 && Array.from({ length: cans }, (_, k) => {
            const p = sp(rel - 14 - k * 14, { damping: 9, stiffness: 240 });
            return <div key={k} style={{ transform: `scale(${Math.min(1.1, p)}) rotate(${(k % 2 ? 6 : -6) * Math.min(1, p)}deg)`, opacity: Math.min(1, p * 2) }}><Can s={190} /></div>;
          })}
          {idx === 3 && Array.from({ length: cups }, (_, k) => {
            const p = sp(rel - 12 - k * 2, { damping: 10, stiffness: 260 });
            return <div key={k} style={{ transform: `scale(${Math.min(1.1, p)})`, opacity: Math.min(1, p * 2) }}><MiniCup s={58} /></div>;
          })}
        </div>
        {idx === 2 && <div style={{ fontFamily: BRAND.heading, fontWeight: 700, fontSize: 40, color: BRAND.text, marginTop: 16, opacity: interpolate(rel, [14 + cans * 14, 24 + cans * 14], [0, 1], clamp) }}>{cans} × {canMl} ml</div>}
        {idx === 3 && <div style={{ fontFamily: BRAND.heading, fontWeight: 700, fontSize: 40, color: BRAND.text, marginTop: 16, opacity: interpolate(rel, [12 + cups * 2, 24 + cups * 2], [0, 1], clamp) }}>{cups} × ~{espMl} ml</div>}
      </div>
    );
  };

  const Recap = () => {
    const rows = [
      { label: "Leitungswasser", v: water, d: 3, col: "#2E8FD0" },
      { label: "Energy Drink", v: canL, d: 2, col: P },
      { label: "Espresso", v: espL, d: 2, col: P },
    ];
    const max = espL;
    return (
      <div style={{ position: "absolute", left: 80, top: 660, width: 920 }}>
        <div style={{ fontFamily: BRAND.mono, fontWeight: 700, fontSize: 26, letterSpacing: 4, color: BRAND.muted, marginBottom: 26 }}>HÖCHSTER PREIS PRO LITER</div>
        {rows.map((r, i) => {
          const p = sp(rel - 6 - i * 12, { damping: 16, stiffness: 120 });
          const wPx = Math.max(10, (r.v / max) * 900) * Math.min(1, p);
          return (
            <div key={i} style={{ marginBottom: 34, opacity: Math.min(1, p * 2) }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontFamily: BRAND.heading, fontWeight: 700, fontSize: 44, color: BRAND.text }}>{r.label}</span>
                <span style={{ fontFamily: BRAND.mono, fontWeight: 700, fontSize: 52, color: r.col }}>{eu(r.v, r.d)} €</span>
              </div>
              <div style={{ height: 34, width: wPx, borderRadius: 17, background: r.col, marginTop: 10, boxShadow: `0 0 18px ${g(r.col, 0.3)}` }} />
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.bg }}>
      <Backdrop />
      <Sfx at={4} src="maximize_006" volume={0.22} />
      <Sfx at={START[1] + 8} src="switch_002" volume={0.22} />
      <Sfx at={START[1] + 14} src="powerUp2" volume={0.16} />
      {Array.from({ length: cans }, (_, k) => <Sfx key={`c${k}`} at={START[2] + 14 + k * 14} src="pluck_001" volume={0.22} />)}
      <Sfx at={START[2] + 14 + cans * 14 + 4} src="impactPlate_heavy_001" volume={0.2} />
      {Array.from({ length: Math.ceil(cups / 3) }, (_, k) => <Sfx key={`e${k}`} at={START[3] + 12 + k * 6} src="tick_002" volume={0.13} />)}
      <Sfx at={START[3] + 12 + cups * 2 + 8} src="impactPlate_heavy_001" volume={0.24} />
      <Sfx at={START[3] + 12 + cups * 2 + 10} src="pluck_002" volume={0.2} />
      <Sfx at={START[4] + 6} src="powerUp2" volume={0.18} />
      <Sfx at={END_AT + 4} src="glitch_002" volume={0.26} />
      <Sfx at={END_AT + 12} src="confirmation_002" volume={0.3} />

      {showJug && (
        <div style={{ position: "absolute", left: 90, top: 640, opacity: Math.min(1, jugIn * 1.5), transform: `translateY(${(1 - Math.min(1, jugIn)) * 120}px)` }}>
          <Jug level={level} liquid={liquid} top={topC} w={400} h={480} />
        </div>
      )}
      {!inEnd && idx >= 1 && idx <= 3 && <Right />}
      {!inEnd && idx === 4 && <Recap />}
      {!inEnd && (
        <>
          <Kinetic key={idx} text={head.text} rel={rel - 2} frames={30} size={head.size} accent={G} top={headTop} />
          <div style={{ position: "absolute", top: subTop, left: 80, width: 860, fontFamily: BRAND.heading, fontWeight: 500, fontSize: 34, lineHeight: 1.25, color: BRAND.muted, opacity: interpolate(rel, [20, 32], [0, 1], clamp) }}>{head.en}</div>
        </>
      )}
      <EndCard f={f} endAt={END_AT} line={`Wo gibt's den ${eu(espLo)}-€-Espresso?`} sub="Steht auf howmuch.live" seed="pl" />
      <Chrome f={f} total={LITER_FRAMES} inEnd={inEnd} left="PREIS-LABOR · VERSUCH 01"
        footer={`Methode: höchster Preis × Liter. Energy Drink: Dose ${canMl} ml, ${canN} Lokale · Espresso: ~${espMl} ml angenommen, ${espN} Lokale · letzter Preis je Lokal, letzte 6 Monate · Leitungswasser: Stadt Wien, ohne Abwassergebühr · Stand ${date}`} />
    </AbsoluteFill>
  );
};
