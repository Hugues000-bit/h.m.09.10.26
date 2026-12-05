// HOW MUCH?! — carousel "Wiener Bestell-Lexikon" (Dec 2026). Light theme, German first, English small.
// One still per slide: 0 = cover, 1..n = one word each (article, word, meaning, how to order it, real price range
// when the app has the product), n+1 = the ask ("Welches Wort fehlt?"). Instagram 1080x1350 (LexikonIg) and
// TikTok photo mode 1080x1920 (LexikonTt, page scaled to 86 %). The TikTok set has no alcohol.
// Prices: lowest and highest latest price per place, last 6 months, number of places. No average, no venue named.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BRAND, a, g, applyTheme, Theme } from "./brand";
import { Backdrop } from "./PriceVideo";
import { useFonts } from "./MapFilms";

export type Icon = "mug" | "seidl" | "pfiff" | "spritzer" | "espresso" | "verl" | "brauner" | "einsp" | "haeferl" | "kaese" | "heisse";
export type Word = { icon: Icon; art: string; word: string; de: string; en: string; say: string; lo?: number; hi?: number; n?: number; where?: string; unit?: string; note?: string };
export type LexikonProps = { theme?: Theme; slide: number; fmt: "ig" | "tt"; words: Word[]; date: string };

const e2 = (v: number) => v.toFixed(2).replace(".", ",");

// ---- flat drawings, fixed colours ----
const BEER = "#F2B632";
const FOAM = "#FFF8E6";
const GLASS = "#BFC8D2";
const Glass: React.FC<{ w: number; h: number; x: number; y: number; fill: number; handle?: boolean; liquid?: string; foam?: boolean }> = ({ w, h, x, y, fill, handle, liquid = BEER, foam = true }) => {
  const lt = y + h * (1 - fill);
  return (
    <g>
      {handle && <path d={`M${x + w} ${y + h * 0.2} C ${x + w + w * 0.45} ${y + h * 0.2}, ${x + w + w * 0.45} ${y + h * 0.75}, ${x + w} ${y + h * 0.75}`} fill="none" stroke={GLASS} strokeWidth={w * 0.1} />}
      <rect x={x} y={lt} width={w} height={y + h - lt} rx={w * 0.08} fill={liquid} />
      {foam && <rect x={x - 2} y={lt - h * 0.1} width={w + 4} height={h * 0.13} rx={h * 0.06} fill={FOAM} stroke="#EADBB5" strokeWidth="2" />}
      <rect x={x} y={y} width={w} height={h} rx={w * 0.08} fill="none" stroke={GLASS} strokeWidth="5" />
      <rect x={x + w * 0.12} y={y + h * 0.12} width={w * 0.1} height={h * 0.74} rx="4" fill="#FFFFFF" opacity="0.45" />
    </g>
  );
};
const Cup: React.FC<{ cx: number; y: number; w: number; h: number; coffee?: string; cream?: boolean }> = ({ cx, y, w, h, coffee = "#4A2A14", cream }) => (
  <g>
    <ellipse cx={cx} cy={y + h + 10} rx={w * 0.85} ry={h * 0.12} fill="#FFFFFF" stroke="#CFCFCF" strokeWidth="3" />
    <path d={`M${cx + w / 2} ${y + h * 0.25} C ${cx + w / 2 + w * 0.32} ${y + h * 0.25}, ${cx + w / 2 + w * 0.32} ${y + h * 0.72}, ${cx + w / 2 - 4} ${y + h * 0.72}`} fill="none" stroke="#CFCFCF" strokeWidth="6" />
    <path d={`M${cx - w / 2} ${y} L${cx + w / 2} ${y} L${cx + w * 0.38} ${y + h} L${cx - w * 0.38} ${y + h} Z`} fill="#FFFFFF" stroke="#CFCFCF" strokeWidth="3" strokeLinejoin="round" />
    <ellipse cx={cx} cy={y + 3} rx={w / 2 - 4} ry={h * 0.09} fill={coffee} />
    {cream && <ellipse cx={cx - w * 0.08} cy={y + 2} rx={w * 0.16} ry={h * 0.04} fill="#C69C6D" opacity="0.8" />}
  </g>
);
const Steam: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g fill="none" stroke="#CFCFCF" strokeWidth="4" strokeLinecap="round">
    <path d={`M${x - 14} ${y} c -8 -12, 8 -18, 0 -32`} />
    <path d={`M${x + 12} ${y} c -8 -12, 8 -18, 0 -32`} />
  </g>
);
const Draw: React.FC<{ icon: Icon; s?: number }> = ({ icon, s = 300 }) => {
  const box = { width: s, height: s, viewBox: "0 0 200 200" };
  const shadow = <ellipse cx="100" cy="186" rx="64" ry="8" fill="#000" opacity="0.07" />;
  switch (icon) {
    case "mug":
      return <svg {...box}>{shadow}<Glass x={52} y={44} w={78} h={138} fill={0.82} handle /></svg>;
    case "seidl":
      return <svg {...box}>{shadow}<Glass x={66} y={78} w={62} h={104} fill={0.8} handle /></svg>;
    case "pfiff":
      return <svg {...box}>{shadow}<Glass x={78} y={112} w={46} h={70} fill={0.78} /></svg>;
    case "spritzer":
      return (
        <svg {...box}>{shadow}
          <Glass x={62} y={54} w={76} h={128} fill={0.78} liquid="#F3E9A6" foam={false} />
          {[[82, 150], [104, 132], [92, 112], [116, 104], [86, 90], [110, 160]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" fill="#FFFFFF" opacity="0.85" />)}
          <path d="M120 40 L 150 22" stroke="#6DBE45" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case "espresso":
      return <svg {...box}>{shadow}<Steam x={96} y={96} /><Cup cx={96} y={108} w={70} h={58} /></svg>;
    case "verl":
      return (
        <svg {...box}>{shadow}<Steam x={96} y={84} />
          <Cup cx={96} y={96} w={92} h={72} coffee="#7A4A22" />
          <path d="M150 40 C 150 60, 128 62, 126 80" fill="none" stroke="#7CC4F0" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );
    case "brauner":
      return (
        <svg {...box}>{shadow}<Cup cx={82} y={108} w={70} h={58} cream />
          <path d="M140 120 L170 120 L166 160 L144 160 Z" fill="#FFFFFF" stroke="#CFCFCF" strokeWidth="3" />
          <path d="M170 126 C 182 128, 182 146, 168 148" fill="none" stroke="#CFCFCF" strokeWidth="4" />
          <rect x="144" y="130" width="22" height="28" fill="#F6EBD6" />
        </svg>
      );
    case "einsp":
      return (
        <svg {...box}>{shadow}
          <path d="M68 64 L132 64 L124 182 L76 182 Z" fill="#4A2A14" stroke={GLASS} strokeWidth="5" strokeLinejoin="round" />
          <path d="M60 66 C 60 30, 140 30, 140 66 C 128 52, 72 52, 60 66 Z" fill="#FFFFFF" stroke="#E5E5E5" strokeWidth="3" />
          <path d="M80 44 C 92 30, 108 30, 120 44" fill="none" stroke="#EEEEEE" strokeWidth="5" />
          <circle cx="100" cy="28" r="5" fill="#8B5A2B" />
        </svg>
      );
    case "haeferl":
      return (
        <svg {...box}>{shadow}<Steam x={92} y={60} />
          <rect x="52" y="74" width="92" height="104" rx="12" fill="#2BA36B" />
          <path d="M144 96 C 176 96, 176 150, 144 150" fill="none" stroke="#2BA36B" strokeWidth="12" />
          <ellipse cx="98" cy="78" rx="44" ry="8" fill="#7A4A22" />
          <rect x="60" y="88" width="10" height="80" rx="5" fill="#FFFFFF" opacity="0.25" />
        </svg>
      );
    case "kaese":
    case "heisse": {
      const body = icon === "kaese" ? ["#D86A49", "#A9442B"] : ["#B5553A", "#7E3420"];
      return (
        <svg {...box}>{shadow}
          <defs><linearGradient id={`lx-${icon}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={body[0]} /><stop offset="1" stopColor={body[1]} /></linearGradient></defs>
          <ellipse cx="150" cy="128" rx="34" ry="28" fill="#E6BC7C" stroke="#B07F43" strokeWidth="4" />
          <ellipse cx="150" cy="128" rx="18" ry="13" fill="#F6E2B8" />
          <rect x="22" y="92" width="134" height="40" rx="20" fill={`url(#lx-${icon})`} stroke="#6E3618" strokeWidth="3" />
          {icon === "kaese" && [[46, 106], [74, 118], [100, 104], [126, 116]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill="#FFD76A" />)}
          <path d="M28 150 C 60 140, 96 160, 132 148" fill="none" stroke="#E2B400" strokeWidth="9" strokeLinecap="round" opacity="0.9" />
          <rect x="36" y="98" width="86" height="7" rx="3.5" fill="#FFFFFF" opacity="0.3" />
        </svg>
      );
    }
  }
};

const Accent: React.FC<{ text: string; size: number }> = ({ text, size }) => (
  <>
    {text.split("|").map((line, li) => (
      <div key={li} style={{ whiteSpace: "nowrap", lineHeight: 1.04 }}>
        {line.split(/(\*[^*]+\*)/).map((part, pi) => {
          const green = part.startsWith("*");
          const col = green ? (BRAND.green as string) : (BRAND.text as string);
          return (
            <span key={pi} style={{ fontFamily: BRAND.heading, fontWeight: 700, fontSize: size, letterSpacing: -size * 0.035, color: col, textShadow: green ? `0 0 ${size * 0.25}px ${g(col, 0.4)}` : "none" }}>
              {part.replace(/\*/g, "")}
            </span>
          );
        })}
      </div>
    ))}
  </>
);

const Page: React.FC<{ slide: number; words: Word[]; date: string }> = ({ slide, words, date }) => {
  const G = BRAND.green as string;
  const P = BRAND.pink as string;
  const total = words.length + 2;
  const Top = () => (
    <div style={{ position: "absolute", top: 64, left: 80, right: 80, display: "flex", justifyContent: "space-between", fontFamily: BRAND.mono, fontSize: 28, letterSpacing: 2 }}>
      <span style={{ color: G, fontWeight: 700 }}>HOW MUCH?! · WIEN</span>
      <span style={{ color: BRAND.muted, fontWeight: 500 }}>{slide + 1} / {total}</span>
    </div>
  );
  const Foot = ({ text, swipe }: { text: string; swipe?: boolean }) => (
    <div style={{ position: "absolute", left: 80, right: 80, bottom: 58, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
      <div style={{ fontFamily: BRAND.mono, fontSize: 22, lineHeight: 1.4, color: BRAND.muted, maxWidth: 720 }}>{text}</div>
      {swipe && <div style={{ fontFamily: BRAND.heading, fontWeight: 700, fontSize: 40, color: G }}>→</div>}
    </div>
  );

  if (slide === 0) {
    return (
      <>
        <Top />
        <div style={{ position: "absolute", top: 150, left: 80, fontFamily: BRAND.mono, fontWeight: 700, fontSize: 28, letterSpacing: 4, color: P }}>WIENER LEXIKON</div>
        <div style={{ position: "absolute", top: 200, left: 80, width: 920 }}>
          <Accent text={`${words.length} Wörter, die du|in Wien zum *Bestellen*|brauchst.`} size={96} />
          <div style={{ fontFamily: BRAND.heading, fontWeight: 500, fontSize: 36, color: BRAND.muted, marginTop: 22 }}>{words.length} words you need to order in Vienna.</div>
        </div>
        <div style={{ position: "absolute", top: 760, left: 60, width: 960, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 18 }}>
          {words.map((w, i) => (
            <div key={i} style={{ width: 210, height: 210, borderRadius: 34, background: BRAND.card as string, border: `3px solid ${BRAND.border}`, boxShadow: `0 12px 30px ${a("#000000", 0.07)}`,
              display: "flex", alignItems: "center", justifyContent: "center", transform: `rotate(${[-4, 3, -2, 4, -3, 2, -4, 3][i % 8]}deg)` }}>
              <Draw icon={w.icon} s={176} />
            </div>
          ))}
        </div>
        <Foot text={`Mit echten Preisen von howmuch.live · Stand ${date}`} swipe />
      </>
    );
  }

  if (slide === total - 1) {
    return (
      <>
        <Top />
        <div style={{ position: "absolute", top: 170, left: 80, width: 920 }}>
          <Accent text={"Welches Wort|*fehlt*?"} size={104} />
          <div style={{ fontFamily: BRAND.heading, fontWeight: 500, fontSize: 36, color: BRAND.muted, marginTop: 20 }}>Which Viennese word is missing? Tell us in the comments.</div>
        </div>
        <div style={{ position: "absolute", top: 470, left: 80, width: 920 }}>
          {words.map((w, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", height: 78, borderBottom: i < words.length - 1 ? `3px dotted ${BRAND.border}` : "none" }}>
              <Draw icon={w.icon} s={72} />
              <div style={{ marginLeft: 18, flex: 1, fontFamily: BRAND.heading, fontWeight: 700, fontSize: 38, color: BRAND.text }}>
                <span style={{ fontWeight: 500, color: BRAND.muted, fontSize: 28, marginRight: 10 }}>{w.art}</span>{w.word}
              </div>
              <div style={{ fontFamily: BRAND.mono, fontWeight: 700, fontSize: 28, color: w.lo != null ? G : (BRAND.muted as string) }}>
                {w.lo != null && w.hi != null ? `${e2(w.lo)}–${e2(w.hi)} €` : "—"}
              </div>
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", top: 470 + words.length * 78 + 34, left: 80, right: 80, display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ padding: "16px 30px", borderRadius: 22, background: G, fontFamily: BRAND.heading, fontWeight: 700, fontSize: 40, color: "#FFFFFF" }}>Schreib's in die Kommentare</div>
        </div>
        <Foot text={`Preise: letzter Preis je Lokal auf howmuch.live, letzte 6 Monate · kein Durchschnitt · Stand ${date}`} />
      </>
    );
  }

  const w = words[slide - 1];
  const hasPrice = w.lo != null && w.hi != null;
  return (
    <>
      <Top />
      <div style={{ position: "absolute", top: 150, left: 80, fontFamily: BRAND.mono, fontWeight: 700, fontSize: 28, letterSpacing: 4, color: BRAND.muted }}>
        <span style={{ color: P }}>WIENER LEXIKON</span> · {String(slide).padStart(2, "0")}
      </div>
      <div style={{ position: "absolute", top: 204, left: 80, width: 920 }}>
        <div style={{ fontFamily: BRAND.heading, fontWeight: 500, fontSize: 40, color: BRAND.muted }}>{w.art}</div>
        <div style={{ fontFamily: BRAND.heading, fontWeight: 700, fontSize: Math.min(128, Math.floor(900 / (w.word.length * 0.56))), letterSpacing: -4, color: G, lineHeight: 1, textShadow: `0 0 30px ${g(G, 0.35)}`, whiteSpace: "nowrap" }}>{w.word}</div>
        <div style={{ fontFamily: BRAND.heading, fontWeight: 700, fontSize: 46, color: BRAND.text, marginTop: 22, lineHeight: 1.18 }}>{w.de}</div>
        <div style={{ fontFamily: BRAND.heading, fontWeight: 500, fontSize: 32, color: BRAND.muted, marginTop: 10 }}>{w.en}</div>
      </div>
      <div style={{ position: "absolute", top: 590, left: 80, width: 320, height: 320, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Draw icon={w.icon} s={310} />
      </div>
      {/* speech bubble: how to order it */}
      <div style={{ position: "absolute", top: 630, left: 440, width: 560 }}>
        <div style={{ fontFamily: BRAND.mono, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: BRAND.muted, marginBottom: 12 }}>SO BESTELLST DU'S</div>
        <div style={{ position: "relative", padding: "26px 30px", borderRadius: 30, background: BRAND.card as string, border: `4px solid ${BRAND.text}`, fontFamily: BRAND.heading, fontWeight: 700, fontSize: 44, color: BRAND.text, lineHeight: 1.15 }}>
          {w.say}
          <div style={{ position: "absolute", left: -22, top: 40, width: 0, height: 0, borderTop: "16px solid transparent", borderBottom: "16px solid transparent", borderRight: `22px solid ${BRAND.text}` }} />
        </div>
        {w.note && <div style={{ fontFamily: BRAND.heading, fontWeight: 500, fontSize: 28, color: BRAND.muted, marginTop: 18, lineHeight: 1.3 }}>{w.note}</div>}
      </div>
      {hasPrice ? (
        <div style={{ position: "absolute", top: 970, left: 80, width: 920, height: 150, borderRadius: 30, background: BRAND.card as string, border: `4px solid ${G}`, boxShadow: `0 14px 36px ${a(G, 0.14)}`,
          display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 36px", boxSizing: "border-box" }}>
          <div>
            <div style={{ fontFamily: BRAND.mono, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: G }}>{w.where ?? "IN WIEN"}</div>
            <div style={{ fontFamily: BRAND.mono, fontWeight: 500, fontSize: 24, color: BRAND.muted, marginTop: 8 }}>{w.n} {w.unit ?? "Lokale"} · letzte 6 Monate</div>
          </div>
          <div style={{ fontFamily: BRAND.mono, fontWeight: 700, fontSize: 72, letterSpacing: -3, color: G, textShadow: `0 0 20px ${g(G, 0.3)}` }}>{`${e2(w.lo!)}–${e2(w.hi!)} €`}</div>
        </div>
      ) : null}
      <Foot text={hasPrice ? `Billigster und teuerster Preis, letzter Preis je Lokal auf howmuch.live · Stand ${date}` : `howmuch.live · Stand ${date}`} swipe />
    </>
  );
};

export const Lexikon: React.FC<LexikonProps> = ({ theme = "light", slide, fmt, words, date }) => {
  applyTheme(theme);
  useFonts();
  if (fmt === "ig") {
    return (
      <AbsoluteFill style={{ backgroundColor: BRAND.bg }}>
        <Backdrop />
        <Page slide={slide} words={words} date={date} />
      </AbsoluteFill>
    );
  }
  const s = 0.86;
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.bg }}>
      <Backdrop />
      <div style={{ position: "absolute", left: 46, top: 250, width: 1080, height: 1350, transform: `scale(${s})`, transformOrigin: "top left" }}>
        <Page slide={slide} words={words} date={date} />
      </div>
    </AbsoluteFill>
  );
};
