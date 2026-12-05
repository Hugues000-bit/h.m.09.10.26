// HOW MUCH?! — carousel "5 Wiener Preise, die überraschen" (Dec 2026). Light theme, German first, English small.
// One still per slide: slide 0 = cover, 1–5 = facts, 6 = the ask ("Welcher hat dich überrascht? Kommentier 1–5").
// Instagram 1080x1350 (Facts5Ig) and TikTok photo mode 1080x1920 (Facts5Tt: same page scaled to 86 %, clear of the
// TikTok buttons on the right and the caption at the bottom). Real prices only: lowest and highest latest price per
// place, number of places, no average, no venue named. Alcohol-free so the same set goes on TikTok.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BRAND, a, g, applyTheme, Theme } from "./brand";
import { Backdrop } from "./PriceVideo";
import { useFonts } from "./MapFilms";

export type Fact = { key: "can" | "schnitzel" | "burger" | "matcha" | "croissant"; label: string; name: string; head: string; en: string; lo: number; hi: number; n: number; calm?: boolean };
export type Facts5Props = { theme?: Theme; slide: number; fmt: "ig" | "tt"; facts: Fact[]; date: string };

const e2 = (v: number) => v.toFixed(2).replace(".", ",");
const x1 = (v: number) => v.toFixed(1).replace(".", ",");

// ---- flat food drawings, fixed colours ----
const Food: React.FC<{ k: Fact["key"]; s?: number }> = ({ k, s = 300 }) => {
  const box = { width: s, height: s };
  if (k === "can")
    return (
      <svg {...box} viewBox="0 0 200 200">
        <ellipse cx="100" cy="186" rx="44" ry="8" fill="#000" opacity="0.08" />
        <rect x="62" y="26" width="76" height="156" rx="14" fill="#2B3A55" />
        <rect x="62" y="70" width="76" height="62" fill="#E61A80" />
        <path d="M70 132 L100 80 L95 112 L130 112 L100 160 L105 130 Z" fill="#FFD91A" opacity="0.95" transform="translate(0 -14) scale(1 0.9)" />
        <ellipse cx="100" cy="28" rx="38" ry="8" fill="#C9CED6" stroke="#8D95A3" strokeWidth="2" />
        <rect x="88" y="22" width="24" height="6" rx="3" fill="#8D95A3" />
        <rect x="70" y="34" width="10" height="140" rx="5" fill="#FFFFFF" opacity="0.18" />
        <text x="100" y="58" textAnchor="middle" fontFamily="JetBrains Mono" fontWeight="700" fontSize="13" fill="#FFFFFF">250 ml</text>
      </svg>
    );
  if (k === "schnitzel")
    return (
      <svg {...box} viewBox="0 0 200 200">
        <ellipse cx="100" cy="120" rx="92" ry="58" fill="#FFFFFF" stroke="#D9D9D9" strokeWidth="3" />
        <path d="M38 118 C 30 90, 70 70, 100 76 C 130 64, 172 86, 164 116 C 170 142, 126 160, 98 152 C 66 162, 30 146, 38 118 Z" fill="#D9A040" stroke="#A86F1E" strokeWidth="3" />
        {[[60, 100], [82, 118], [110, 96], [132, 122], [96, 138], [70, 132], [140, 104]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="#B97B26" opacity="0.7" />)}
        <path d="M140 150 L178 150 A 19 19 0 0 1 140 150 Z" fill="#FFE45C" stroke="#D6B400" strokeWidth="2" transform="rotate(-20 160 150)" />
        <path d="M24 92 C 34 78, 50 80, 54 90 C 44 92, 34 96, 24 92 Z" fill="#6DBE45" />
        <path d="M30 104 C 42 94, 56 98, 56 106 C 46 108, 38 108, 30 104 Z" fill="#4FA33A" />
      </svg>
    );
  if (k === "burger")
    return (
      <svg {...box} viewBox="0 0 200 200">
        <ellipse cx="100" cy="182" rx="70" ry="8" fill="#000" opacity="0.08" />
        <path d="M34 92 C 34 50, 166 50, 166 92 Z" fill="#E0A24F" stroke="#B5772A" strokeWidth="3" />
        {[[70, 70], [96, 62], [122, 70], [84, 80], [110, 80], [140, 80]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="4" ry="2.4" fill="#FFF1CF" />)}
        <path d="M30 98 C 50 90, 60 108, 80 98 S 110 108, 130 98 S 160 108, 170 98 L 170 104 L 30 104 Z" fill="#6DBE45" />
        <path d="M36 104 L164 104 L156 118 L120 112 L100 124 L80 112 L44 118 Z" fill="#FFC93C" />
        <rect x="32" y="110" width="136" height="26" rx="12" fill="#6B3A1E" />
        <path d="M34 144 L166 144 C 166 166, 34 166, 34 144 Z" fill="#E0A24F" stroke="#B5772A" strokeWidth="3" />
      </svg>
    );
  if (k === "matcha")
    return (
      <svg {...box} viewBox="0 0 200 200">
        <ellipse cx="100" cy="180" rx="66" ry="9" fill="#000" opacity="0.08" />
        <path d="M44 70 L156 70 L144 172 C 142 180, 58 180, 56 172 Z" fill="#FFFFFF" stroke="#BFBFBF" strokeWidth="3" />
        <path d="M156 92 C 182 92, 182 132, 150 136" fill="none" stroke="#BFBFBF" strokeWidth="7" />
        <ellipse cx="100" cy="74" rx="54" ry="11" fill="#8DBB4C" />
        <path d="M100 66 C 92 70, 92 80, 100 84 C 108 80, 108 70, 100 66 Z M100 66 L100 84" fill="#DCEFB8" stroke="#BFDB8E" strokeWidth="1.5" />
        <path d="M72 46 C 64 36, 80 30, 74 20" fill="none" stroke="#C8C8C8" strokeWidth="4" strokeLinecap="round" />
        <path d="M126 46 C 118 36, 134 30, 128 20" fill="none" stroke="#C8C8C8" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  const lobes: [number, number, number, number, number][] = [
    [26, 136, 11, 14, -62], [174, 136, 11, 14, 62],
    [44, 118, 18, 23, -44], [156, 118, 18, 23, 44],
    [70, 104, 25, 30, -22], [130, 104, 25, 30, 22],
    [100, 98, 31, 36, 0],
  ];
  return (
    <svg {...box} viewBox="0 0 200 200">
      <ellipse cx="100" cy="160" rx="80" ry="9" fill="#000" opacity="0.08" />
      {lobes.map(([cx, cy, rx, ry, r], i) => (
        <g key={i} transform={`rotate(${r} ${cx} ${cy})`}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={i % 2 ? "#D9922F" : "#E8AC4F"} stroke="#B07020" strokeWidth="2.5" />
          <ellipse cx={cx} cy={cy - ry * 0.45} rx={rx * 0.55} ry={ry * 0.18} fill="#FFFFFF" opacity="0.28" />
        </g>
      ))}
    </svg>
  );
};

// accent spans in headlines: *word* = green, ~word~ = pink
const Accent: React.FC<{ text: string; size: number }> = ({ text, size }) => (
  <>
    {text.split("|").map((line, li) => (
      <div key={li} style={{ whiteSpace: "nowrap", lineHeight: 1.04 }}>
        {line.split(/(\*[^*]+\*|~[^~]+~)/).map((part, pi) => {
          const green = part.startsWith("*");
          const pink = part.startsWith("~");
          const col = green ? (BRAND.green as string) : pink ? (BRAND.pink as string) : (BRAND.text as string);
          return (
            <span key={pi} style={{ fontFamily: BRAND.heading, fontWeight: 700, fontSize: size, letterSpacing: -size * 0.035, color: col, textShadow: green || pink ? `0 0 ${size * 0.25}px ${g(col, 0.4)}` : "none" }}>
              {part.replace(/[*~]/g, "")}
            </span>
          );
        })}
      </div>
    ))}
  </>
);

const Page: React.FC<{ slide: number; facts: Fact[]; date: string }> = ({ slide, facts, date }) => {
  const G = BRAND.green as string;
  const P = BRAND.pink as string;
  const total = facts.length;
  const Top = ({ right }: { right: string }) => (
    <div style={{ position: "absolute", top: 64, left: 80, right: 80, display: "flex", justifyContent: "space-between", fontFamily: BRAND.mono, fontSize: 28, letterSpacing: 2 }}>
      <span style={{ color: G, fontWeight: 700 }}>HOW MUCH?! · WIEN</span>
      <span style={{ color: BRAND.muted, fontWeight: 500 }}>{right}</span>
    </div>
  );
  const Foot = ({ text, swipe }: { text: string; swipe?: boolean }) => (
    <div style={{ position: "absolute", left: 80, right: 80, bottom: 58, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
      <div style={{ fontFamily: BRAND.mono, fontSize: 22, lineHeight: 1.4, color: BRAND.muted, maxWidth: 700 }}>{text}</div>
      {swipe && <div style={{ fontFamily: BRAND.heading, fontWeight: 700, fontSize: 40, color: G }}>→</div>}
    </div>
  );

  if (slide === 0) {
    return (
      <>
        <Top right="1 / 7" />
        <div style={{ position: "absolute", top: 170, left: 80, width: 920 }}>
          <Accent text={"5 Wiener Preise,|die *überraschen*."} size={104} />
          <div style={{ fontFamily: BRAND.heading, fontWeight: 500, fontSize: 36, color: BRAND.muted, marginTop: 22 }}>5 Vienna prices that'll surprise you.</div>
        </div>
        {/* fan of the five, each with a hidden price tag */}
        {facts.map((fc, i) => {
          const x = 64 + i * 192;
          const y = 640 + (i % 2) * 70;
          const rot = [-8, 5, -4, 7, -6][i];
          return (
            <div key={fc.key} style={{ position: "absolute", left: x, top: y, width: 190, transform: `rotate(${rot}deg)`, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ width: 186, height: 186, borderRadius: 30, background: BRAND.card as string, border: `3px solid ${BRAND.border}`, boxShadow: `0 14px 34px ${a("#000000", 0.08)}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Food k={fc.key} s={150} />
              </div>
              <div style={{ marginTop: 14, padding: "6px 16px", borderRadius: 14, background: a(BRAND.yellow as string, 0.16), border: `2px solid ${BRAND.yellow}`, fontFamily: BRAND.mono, fontWeight: 700, fontSize: 28, color: BRAND.yellow }}>?,?? €</div>
            </div>
          );
        })}
        <div style={{ position: "absolute", top: 1010, left: 80, right: 80, fontFamily: BRAND.heading, fontWeight: 700, fontSize: 40, color: BRAND.text }}>
          Nr. 5 hätten wir nicht erwartet. <span style={{ color: BRAND.muted, fontWeight: 500, fontSize: 30 }}>Swipe →</span>
        </div>
        <Foot text={`Echte Preise von howmuch.live · Stand ${date}`} swipe />
      </>
    );
  }

  if (slide === total + 1) {
    return (
      <>
        <Top right={`${total + 2} / ${total + 2}`} />
        <div style={{ position: "absolute", top: 170, left: 80, width: 920 }}>
          <Accent text={"Welcher hat dich|am meisten *überrascht*?"} size={80} />
          <div style={{ fontFamily: BRAND.heading, fontWeight: 500, fontSize: 34, color: BRAND.muted, marginTop: 20 }}>Which one surprised you most? Comment the number.</div>
        </div>
        <div style={{ position: "absolute", top: 520, left: 80, width: 920 }}>
          {facts.map((fc, i) => (
            <div key={fc.key} style={{ display: "flex", alignItems: "center", height: 96, borderBottom: i < total - 1 ? `3px dotted ${BRAND.border}` : "none" }}>
              <div style={{ width: 70, fontFamily: BRAND.mono, fontWeight: 700, fontSize: 44, color: G }}>{i + 1}</div>
              <Food k={fc.key} s={78} />
              <div style={{ marginLeft: 20, flex: 1, fontFamily: BRAND.heading, fontWeight: 700, fontSize: 40, color: BRAND.text }}>{fc.name}</div>
              <div style={{ fontFamily: BRAND.mono, fontWeight: 700, fontSize: 34, color: BRAND.muted }}>{`${e2(fc.lo)}–${e2(fc.hi)} €`}</div>
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", top: 1040, left: 80, right: 80, display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ padding: "16px 30px", borderRadius: 22, background: G, fontFamily: BRAND.heading, fontWeight: 700, fontSize: 42, color: "#FFFFFF" }}>Kommentier 1–5</div>
          <div style={{ fontFamily: BRAND.heading, fontWeight: 500, fontSize: 30, color: BRAND.muted, lineHeight: 1.3 }}>Wo es was kostet:<br /><span style={{ color: BRAND.text, fontWeight: 700 }}>howmuch.live</span></div>
        </div>
        <Foot text={`Letzter Preis je Lokal · kein Durchschnitt · kein Lokal genannt · Stand ${date}`} />
      </>
    );
  }

  const fc = facts[slide - 1];
  const ratio = fc.hi / fc.lo;
  const Card = ({ which }: { which: "lo" | "hi" }) => {
    const col = which === "lo" ? G : P;
    return (
      <div style={{ width: 400, height: 230, borderRadius: 30, background: BRAND.card as string, border: `4px solid ${col}`, boxShadow: `0 16px 40px ${a(col, 0.14)}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: BRAND.mono, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: col }}>{which === "lo" ? "BILLIGSTE · CHEAPEST" : "TEUERSTE · PRICIEST"}</div>
        <div style={{ fontFamily: BRAND.mono, fontWeight: 700, fontSize: e2(which === "lo" ? fc.lo : fc.hi).length >= 5 ? 82 : 98, letterSpacing: -4, color: col, marginTop: 6, textShadow: `0 0 24px ${g(col, 0.35)}` }}>{e2(which === "lo" ? fc.lo : fc.hi)} €</div>
      </div>
    );
  };
  return (
    <>
      <Top right={`${slide + 1} / ${total + 2}`} />
      <div style={{ position: "absolute", top: 150, left: 80, fontFamily: BRAND.mono, fontWeight: 700, fontSize: 28, letterSpacing: 3, color: BRAND.muted }}>
        <span style={{ color: G }}>{String(slide).padStart(2, "0")}</span> · {fc.label}
      </div>
      <div style={{ position: "absolute", top: 206, left: 80, width: 920 }}>
        <Accent text={fc.head} size={Math.min(92, Math.floor(900 / (Math.max(...fc.head.replace(/[*~]/g, "").split("|").map((l) => l.length)) * 0.53)))} />
        <div style={{ fontFamily: BRAND.heading, fontWeight: 500, fontSize: 32, color: BRAND.muted, marginTop: 18, lineHeight: 1.3 }}>{fc.en}</div>
      </div>
      <div style={{ position: "absolute", top: 500, left: 0, width: 1080, display: "flex", justifyContent: "center" }}>
        <Food k={fc.key} s={330} />
      </div>
      <div style={{ position: "absolute", top: 870, left: 80, width: 920, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Card which="lo" />
        <Card which="hi" />
      </div>
      <div style={{ position: "absolute", top: 830, left: 0, width: 1080, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "10px 24px", borderRadius: 40, background: fc.calm ? (BRAND.text as string) : P, fontFamily: BRAND.mono, fontWeight: 700, fontSize: 34, color: "#FFFFFF", boxShadow: `0 8px 24px ${a("#000000", 0.15)}` }}>
          {fc.calm ? `nur +${e2(fc.hi - fc.lo)} €` : `${x1(ratio)}×`}
        </div>
      </div>
      <Foot text={`${fc.n} Lokale in Wien · letzter Preis je Lokal · kein Durchschnitt · Stand ${date}`} swipe />
    </>
  );
};

export const Facts5: React.FC<Facts5Props> = ({ theme = "light", slide, fmt, facts, date }) => {
  applyTheme(theme);
  useFonts();
  if (fmt === "ig") {
    return (
      <AbsoluteFill style={{ backgroundColor: BRAND.bg }}>
        <Backdrop />
        <Page slide={slide} facts={facts} date={date} />
      </AbsoluteFill>
    );
  }
  // TikTok photo mode: same page, scaled, kept away from the right-hand buttons and the bottom caption
  const s = 0.86;
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.bg }}>
      <Backdrop />
      <div style={{ position: "absolute", left: 46, top: 250, width: 1080, height: 1350, transform: `scale(${s})`, transformOrigin: "top left" }}>
        <Page slide={slide} facts={facts} date={date} />
      </div>
    </AbsoluteFill>
  );
};
