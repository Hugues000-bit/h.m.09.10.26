// HOW MUCH?! — "Was kostet's am Würstelstand?" (Dec 2026). Light theme, German first, English small, no voice.
// A Würstelstand price board: three rows (Bratwurst, Käsekrainer, Currywurst) start at "?,?? €" so the viewer
// guesses, then each row lands on the real range (lowest–highest latest price per stand, no average).
// Then an isotype count of the stands on our map (most of them in the 1st district, many Bezirke with none)
// and the one ask: "Dein Stammstand fehlt?". All numbers come in as props. No stand is ever named.
import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND, a, g, applyTheme, Theme } from "./brand";
import { Backdrop, Sfx } from "./PriceVideo";
import { Kinetic } from "./MotionIntro";
import { Chrome, EndCard, useFonts } from "./MapFilms";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const LEN = [60, 78, 78, 78, 126, 84]; // hook, row 1, row 2, row 3, stands count, ask
const START = LEN.reduce<number[]>((acc, l, i) => [...acc, i === 0 ? 0 : acc[i - 1] + LEN[i - 1]], []);
const END_AT = START[5] + LEN[5];
export const WUERSTEL_FRAMES = END_AT + 96;
const LAND = 28; // frames of digit shuffle before a row lands

export type BoardRow = { kind: "brat" | "kaese" | "curry"; name: string; sub: string; en: string; lo: number; hi: number; n: number };
export type WuerstelProps = { theme?: Theme; rows: BoardRow[]; stands: number; first: number; others: string[]; empty: number; date: string };

const e2 = (v: number) => v.toFixed(2).replace(".", ",");
const rnd = (s: number) => {
  const x = Math.sin(s * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

// Food drawings: fixed colours, readable on both themes
const Sausage: React.FC<{ kind: BoardRow["kind"]; w?: number; ghost?: boolean }> = ({ kind, w = 130, ghost }) => {
  const h = w * 0.54;
  if (ghost) {
    return (
      <svg width={w} height={h} viewBox="0 0 130 70">
        <rect x="8" y="22" width="114" height="28" rx="14" fill="none" stroke={BRAND.pink as string} strokeWidth="4" strokeDasharray="9 7" />
        <text x="65" y="44" textAnchor="middle" fontFamily="JetBrains Mono" fontWeight="700" fontSize="22" fill={BRAND.pink as string}>?</text>
      </svg>
    );
  }
  if (kind === "curry") {
    return (
      <svg width={w} height={h} viewBox="0 0 130 70">
        <path d="M6 34 L124 34 L114 62 L16 62 Z" fill="#F3E7D1" stroke="#C9B38C" strokeWidth="3" strokeLinejoin="round" />
        {[0, 1, 2, 3, 4].map((k) => (
          <rect key={k} x={16 + k * 20} y={22 + (k % 2) * 3} width="17" height="18" rx="7" fill="#C27238" stroke="#8E4A1F" strokeWidth="2" />
        ))}
        <path d="M14 26 C 30 14, 42 34, 58 22 S 88 30, 102 20 S 118 26, 120 24" fill="none" stroke="#D8361F" strokeWidth="7" strokeLinecap="round" />
        {[22, 38, 51, 67, 79, 95, 108].map((x, k) => <circle key={k} cx={x} cy={k % 2 ? 18 : 30} r="2.2" fill="#E2A100" />)}
      </svg>
    );
  }
  const body = kind === "kaese" ? ["#D86A49", "#A9442B"] : ["#CB7C40", "#9A5226"];
  const id = `sg-${kind}`;
  return (
    <svg width={w} height={h} viewBox="0 0 130 70">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={body[0]} />
          <stop offset="1" stopColor={body[1]} />
        </linearGradient>
      </defs>
      {/* Scherzl (bread end) behind the sausage */}
      <ellipse cx="104" cy="46" rx="22" ry="17" fill="#E6BC7C" stroke="#B07F43" strokeWidth="3" />
      <ellipse cx="104" cy="46" rx="12" ry="8" fill="#F6E2B8" />
      <rect x="6" y="20" width="104" height="28" rx="14" fill={`url(#${id})`} stroke="#7A3D19" strokeWidth="2.5" />
      {[30, 50, 70].map((x) => <line key={x} x1={x} y1="24" x2={x + 10} y2="44" stroke="#6B3414" strokeWidth="3" strokeLinecap="round" opacity="0.55" />)}
      {kind === "kaese" && [[22, 30], [42, 38], [60, 28], [80, 36], [94, 28]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="3.4" fill="#FFD76A" />)}
      <rect x="16" y="24" width="70" height="5" rx="2.5" fill="#FFFFFF" opacity="0.35" />
    </svg>
  );
};

const En: React.FC<{ text: string; top: number; rel: number }> = ({ text, top, rel }) => (
  <div style={{ position: "absolute", top, left: 80, width: 840, fontFamily: BRAND.heading, fontWeight: 500, fontSize: 34, lineHeight: 1.25, color: BRAND.muted, opacity: interpolate(rel, [22, 34], [0, 1], clamp) }}>{text}</div>
);

export const WuerstelBoard: React.FC<WuerstelProps> = ({ theme = "light", rows, stands, first, others, empty, date }) => {
  applyTheme(theme);
  useFonts();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const G = BRAND.green as string;
  const P = BRAND.pink as string;
  const Y = BRAND.yellow as string;
  const idx = Math.max(0, START.filter((t) => f >= t).length - 1);
  const rel = f - START[idx];
  const inEnd = f >= END_AT;
  const sp = (fr: number, cfg = { damping: 12, stiffness: 180 }) => spring({ frame: fr, fps, config: cfg });

  // headline per block: the question stays up while the three rows land
  const heads: { key: number; text: string; size: number; en: string }[] = [
    { key: 0, text: "Was kostet's|am *Würstelstand*?", size: 96, en: "Vienna sausage stands. Guess each price before it drops." },
    { key: 4, text: `*${stands}* Würstelstände|auf unserer Karte.`, size: 86, en: `${stands} sausage stands on our map. ${first} of them in the 1st district.` },
    { key: 5, text: "Dein *Stammstand*|fehlt?", size: 96, en: "Your go-to stand isn't on the map yet?" },
  ];
  const head = idx >= 5 ? heads[2] : idx === 4 ? heads[1] : heads[0];
  const headRel = f - START[head.key];
  const headTop = 268;
  const subTop = headTop + head.text.split("|").length * head.size * 1.05 + 12;

  // ---- the board (blocks 0–3, back in block 5 with a fourth, empty row) ----
  const BX = 80;
  const BW = 920;
  const BT = 618;
  const HEAD_H = 128;
  const ROW_H = idx === 5 ? 140 : 170;
  const boardIn = sp(f - 6, { damping: 14, stiffness: 150 });
  const boardOut = idx === 4 ? interpolate(rel, [0, 12], [1, 0], clamp) : 1;
  const boardBack = idx === 5 ? sp(rel - 2, { damping: 14, stiffness: 160 }) : 1;
  const fourth = idx === 5 ? interpolate(rel, [8, 22], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) : 0;
  const showBoard = !inEnd && idx !== 4 ? true : idx === 4 && rel < 12;
  const boardH = HEAD_H + (rows.length + fourth) * ROW_H + 18;

  const rowState = (i: number) => {
    const t = f - START[1 + i];
    if (t < 0) return { mode: "idle" as const, t };
    if (t < LAND) return { mode: "spin" as const, t };
    return { mode: "done" as const, t: t - LAND };
  };

  const priceCell = (r: BoardRow, i: number) => {
    const s = rowState(i);
    if (s.mode === "idle") {
      const blink = 0.55 + 0.45 * Math.abs(Math.sin((f + i * 9) / 11));
      return <span style={{ color: a(Y, 0.6 + 0.4 * blink) }}>?,?? €</span>;
    }
    if (s.mode === "spin") {
      const k = Math.floor(s.t / 2);
      const lo = 3 + Math.floor(rnd(k * 7 + i) * 5);
      const hi = lo + 1 + Math.floor(rnd(k * 11 + i) * 4);
      const d = (n: number) => Math.floor(rnd(k * 13 + n + i * 5) * 10);
      return <span style={{ color: Y }}>{`${lo},${d(1)}${d(2)}–${hi},${d(3)}${d(4)} €`}</span>;
    }
    const pop = sp(s.t, { damping: 9, stiffness: 220 });
    return <span style={{ color: G, display: "inline-block", transform: `scale(${0.8 + 0.2 * Math.min(1.15, pop)})`, transformOrigin: "right center", textShadow: `0 0 18px ${g(G, 0.45)}` }}>{`${e2(r.lo)}–${e2(r.hi)} €`}</span>;
  };

  const Board = () => {
    const y = (1 - Math.min(1, boardIn)) * 140 + (1 - boardBack) * 60;
    const op = Math.min(1, boardIn * 1.6) * boardOut * Math.min(1, boardBack * 1.4);
    return (
      <div style={{ position: "absolute", left: BX, top: BT, width: BW, height: boardH, transform: `translateY(${y}px) scale(${0.96 + 0.04 * boardOut})`, opacity: op,
        borderRadius: 30, background: BRAND.card as string, border: `3px solid ${BRAND.text}`, boxShadow: `0 22px 60px ${a("#000000", 0.12)}`, overflow: "hidden" }}>
        {/* header strip */}
        <div style={{ height: HEAD_H, background: P, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontFamily: BRAND.heading, fontWeight: 700, fontSize: 58, letterSpacing: 12, color: "#FFFFFF", lineHeight: 1 }}>WÜRSTELSTAND</div>
          <div style={{ fontFamily: BRAND.mono, fontWeight: 500, fontSize: 22, letterSpacing: 4, color: a("#FFFFFF", 0.85), marginTop: 10 }}>ECHTE PREISE · WIEN · DEZ 2026</div>
        </div>
        {rows.map((r, i) => {
          const s = rowState(i);
          const tint = s.mode === "spin" ? a(Y, 0.1) : s.mode === "done" ? a(G, interpolate(s.t, [0, 10, 40], [0.16, 0.12, 0.06], clamp)) : "transparent";
          const faded = idx === 5 ? 0.42 : 1;
          return (
            <div key={i} style={{ position: "absolute", left: 0, right: 0, top: HEAD_H + i * ROW_H, height: ROW_H, background: tint, opacity: faded,
              borderTop: i === 0 ? "none" : `3px dotted ${BRAND.border}`, display: "flex", alignItems: "center", padding: "0 34px", boxSizing: "border-box" }}>
              {s.mode === "spin" && <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 10, background: Y }} />}
              <div style={{ width: 140, display: "flex", justifyContent: "center" }}><Sausage kind={r.kind} w={idx === 5 ? 120 : 140} /></div>
              <div style={{ marginLeft: 22, flex: 1 }}>
                <div style={{ fontFamily: BRAND.heading, fontWeight: 700, fontSize: 52, letterSpacing: -1, color: BRAND.text, lineHeight: 1.05 }}>{r.name}</div>
                <div style={{ fontFamily: BRAND.heading, fontWeight: 500, fontSize: 28, color: BRAND.muted, marginTop: 6 }}>
                  {r.sub} <span style={{ opacity: 0.75 }}>· {r.en}</span>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: BRAND.mono, fontWeight: 700, fontSize: 52, letterSpacing: -1.5, whiteSpace: "nowrap" }}>{priceCell(r, i)}</div>
                <div style={{ fontFamily: BRAND.mono, fontWeight: 500, fontSize: 25, color: BRAND.muted, marginTop: 8, opacity: s.mode === "done" ? interpolate(s.t, [6, 16], [0, 1], clamp) : 0 }}>
                  an {r.n} Ständen · {r.n} stands
                </div>
              </div>
            </div>
          );
        })}
        {fourth > 0 && (
          <div style={{ position: "absolute", left: 18, right: 18, top: HEAD_H + rows.length * ROW_H + 12, height: ROW_H - 24, opacity: fourth,
            border: `4px dashed ${P}`, borderRadius: 22, display: "flex", alignItems: "center", padding: "0 18px", boxSizing: "border-box",
            background: a(P, 0.05 + 0.05 * Math.abs(Math.sin(rel / 8))) }}>
            <div style={{ width: 140, display: "flex", justifyContent: "center" }}><Sausage kind="brat" w={120} ghost /></div>
            <div style={{ marginLeft: 22, flex: 1 }}>
              <div style={{ fontFamily: BRAND.heading, fontWeight: 700, fontSize: 44, letterSpacing: -1, color: P, lineHeight: 1.05 }}>+ Dein Stand</div>
              <div style={{ fontFamily: BRAND.heading, fontWeight: 500, fontSize: 26, color: BRAND.muted, marginTop: 6 }}>your stand</div>
            </div>
            <div style={{ fontFamily: BRAND.mono, fontWeight: 700, fontSize: 46, color: P, opacity: 0.55 + 0.45 * Math.abs(Math.sin(rel / 7)) }}>?,?? €</div>
          </div>
        )}
      </div>
    );
  };

  // ---- block 4: isotype count of the stands on the map ----
  const Count = () => {
    const lines: { top: number; at: number; label: string; small?: string; count: string; col: string; icons: number; ghost?: boolean }[] = [
      { top: 650, at: 10, label: "1. Bezirk", count: String(first), col: G, icons: first },
      { top: 866, at: 42, label: `${others.length} andere Bezirke`, small: others.join(" · "), count: String(others.length), col: G, icons: others.length },
      { top: 1080, at: 74, label: `${empty} Bezirke`, small: "noch kein einziger · none yet", count: "0", col: P, icons: empty, ghost: true },
    ];
    return (
      <>
        {lines.map((l, li) => {
          const t = rel - l.at;
          const inL = sp(t, { damping: 13, stiffness: 200 });
          return (
            <div key={li} style={{ position: "absolute", left: 80, width: 920, top: l.top, opacity: Math.min(1, inL * 1.5), transform: `translateY(${(1 - Math.min(1, inL)) * 40}px)` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <div>
                  <span style={{ fontFamily: BRAND.heading, fontWeight: 700, fontSize: 44, color: l.ghost ? P : (BRAND.text as string), letterSpacing: -1 }}>{l.label}</span>
                  {l.small && <span style={{ fontFamily: BRAND.mono, fontWeight: 500, fontSize: 24, color: BRAND.muted, marginLeft: 18 }}>{l.small}</span>}
                </div>
                <div style={{ fontFamily: BRAND.mono, fontWeight: 700, fontSize: 64, color: l.col, textShadow: `0 0 18px ${g(l.col, 0.4)}` }}>{l.count}</div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: l.ghost ? "8px 12px" : 10, marginTop: 14, width: 920 }}>
                {Array.from({ length: l.icons }, (_, k) => {
                  const p = sp(t - 6 - k * (l.ghost ? 1.5 : 3), { damping: 9, stiffness: 240 });
                  return (
                    <div key={k} style={{ transform: `scale(${Math.min(1.1, p)}) rotate(${(k % 2 ? 1 : -1) * 4}deg)`, opacity: Math.min(1, p * 2) }}>
                      <Sausage kind={l.ghost ? "brat" : k % 3 === 1 ? "kaese" : "brat"} w={l.ghost ? 100 : 118} ghost={l.ghost} />
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </>
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.bg }}>
      <Backdrop />
      <Sfx at={4} src="maximize_006" volume={0.22} />
      <Sfx at={14} src="pluck_001" volume={0.24} />
      {rows.map((_, i) => (
        <React.Fragment key={i}>
          <Sfx at={START[1 + i]} src="switch_002" volume={0.24} />
          {[0, 1, 2, 3, 4, 5].map((k) => <Sfx key={k} at={START[1 + i] + 2 + k * 4} src="tick_002" volume={0.14} />)}
          <Sfx at={START[1 + i] + LAND} src="impactPlate_heavy_001" volume={0.22} />
          <Sfx at={START[1 + i] + LAND + 2} src="pluck_002" volume={0.2} />
        </React.Fragment>
      ))}
      <Sfx at={START[4] + 10} src="powerUp2" volume={0.2} />
      <Sfx at={START[4] + 42} src="tick_001" volume={0.22} />
      <Sfx at={START[4] + 74} src="glitch_002" volume={0.22} />
      <Sfx at={START[5] + 6} src="maximize_006" volume={0.22} />
      <Sfx at={START[5] + 20} src="pluck_001" volume={0.24} />
      <Sfx at={END_AT + 4} src="glitch_002" volume={0.26} />
      <Sfx at={END_AT + 12} src="confirmation_002" volume={0.3} />

      {showBoard && <Board />}
      {!inEnd && idx === 4 && <Count />}
      {!inEnd && (
        <>
          <Kinetic key={head.key} text={head.text} rel={headRel - 2} frames={32} size={head.size} accent={G} top={headTop} />
          <En text={head.en} top={subTop} rel={headRel} />
        </>
      )}
      <EndCard f={f} endAt={END_AT} line="Dein Stand fehlt?" sub="Foto vom Preisschild · snap the board" seed="ws" />
      <Chrome f={f} total={WUERSTEL_FRAMES} inEnd={inEnd} left="HOW MUCH?! · WÜRSTELSTAND"
        footer={`Preise: letzter Preis je Stand auf howmuch.live, eingetragen in den letzten 6 Monaten · kein Durchschnitt · Karte: alle Würstelstände mit Preis · Stand ${date}`} />
    </AbsoluteFill>
  );
};
