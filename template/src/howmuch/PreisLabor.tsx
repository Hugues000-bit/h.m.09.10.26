// HOW MUCH?! — "Preis-Labor" series (Dec 2026). German first, English small, no voice.
// Every episode follows the same lab notebook: FRAGE → MESSUNG → ERGEBNIS → FAZIT, one instrument, and a
// "Methode" line always on screen. Rules: only quantities that are known or stated, no average, compare a place
// with itself when possible, no venue named. Episode 01 is ProLiter.tsx.
//   Labor90    (Versuch 02): how prices end — cents histogram of every latest price on the map.
//   LaborSeidl (Versuch 03): Seidl vs Krügerl per litre, at the same place, same day.
import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND, a, g, applyTheme, Theme } from "./brand";
import { Backdrop, Sfx } from "./PriceVideo";
import { Kinetic } from "./MotionIntro";
import { Chrome, EndCard, useFonts } from "./MapFilms";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const starts = (len: number[]) => len.reduce<number[]>((acc, l, i) => [...acc, i === 0 ? 0 : acc[i - 1] + len[i - 1]], []);
const eu = (v: number, d = 2) => v.toFixed(d).replace(".", ",");
const th = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

// stage label + headline + English line, shared by both episodes
const Stage: React.FC<{ stage: string; step: number; text: string; size: number; en: string; rel: number; k: number }> = ({ stage, step, text, size, en, rel, k }) => {
  const P = BRAND.pink as string;
  const top = 290;
  const subTop = top + text.split("|").length * size * 1.05 + 14;
  return (
    <>
      <div style={{ position: "absolute", top: 232, left: 80, display: "flex", alignItems: "center", gap: 14, fontFamily: BRAND.mono, fontWeight: 700, fontSize: 26, letterSpacing: 5, color: P, opacity: interpolate(rel, [0, 8], [0, 1], clamp) }}>
        {[0, 1, 2, 3].map((i) => <span key={i} style={{ width: 14, height: 14, borderRadius: 7, background: i <= step ? P : a(P, 0.25) }} />)}
        <span style={{ marginLeft: 6 }}>{stage}</span>
      </div>
      <Kinetic key={k} text={text} rel={rel - 2} frames={30} size={size} accent={BRAND.green as string} top={top} />
      <div style={{ position: "absolute", top: subTop, left: 80, width: 860, fontFamily: BRAND.heading, fontWeight: 500, fontSize: 34, lineHeight: 1.25, color: BRAND.muted, opacity: interpolate(rel, [20, 32], [0, 1], clamp) }}>{en}</div>
    </>
  );
};

// ======================= Versuch 02: Die ,90-Stadt =======================
export type Labor90Props = { theme?: Theme; date: string; counts: number[]; labels: string[]; total: number; c99: number; c95: number };
const L90 = [72, 96, 108, 108, 102];
const S90 = starts(L90);
const E90 = S90[4] + L90[4];
export const LABOR90_FRAMES = E90 + 96;

const Tag: React.FC<{ euros: string; cents: string; w: number; centsCol: string; strike?: boolean; dimEuro?: number }> = ({ euros, cents, w, centsCol, strike, dimEuro = 1 }) => {
  const h = w * 0.52;
  return (
    <div style={{ position: "relative", width: w, height: h, borderRadius: h * 0.16, background: BRAND.card as string, border: `5px solid ${BRAND.text}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 20px 50px ${a("#000000", 0.25)}` }}>
      <div style={{ position: "absolute", left: h * 0.16, top: h / 2 - 14, width: 28, height: 28, borderRadius: 14, border: `5px solid ${BRAND.text}` }} />
      <div style={{ fontFamily: BRAND.mono, fontWeight: 700, fontSize: h * 0.5, letterSpacing: -4, color: BRAND.text, marginLeft: h * 0.25, whiteSpace: "nowrap" }}>
        <span style={{ opacity: dimEuro }}>{euros}</span>
        <span style={{ color: centsCol, textShadow: `0 0 24px ${g(centsCol, 0.5)}` }}>{cents}</span>
        <span style={{ opacity: dimEuro, fontSize: h * 0.36 }}> €</span>
      </div>
      {strike && <div style={{ position: "absolute", left: "8%", right: "8%", top: "48%", height: 12, borderRadius: 6, background: BRAND.pink as string, transform: "rotate(-12deg)", boxShadow: `0 0 20px ${g(BRAND.pink as string, 0.6)}` }} />}
    </div>
  );
};

export const Labor90: React.FC<Labor90Props> = ({ theme = "dark", date, counts, labels, total, c99, c95 }) => {
  applyTheme(theme);
  useFonts();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const G = BRAND.green as string;
  const P = BRAND.pink as string;
  const idx = Math.max(0, S90.filter((t) => f >= t).length - 1);
  const rel = f - S90[idx];
  const inEnd = f >= E90;
  const sp = (fr: number, cfg = { damping: 12, stiffness: 180 }) => spring({ frame: fr, fps, config: cfg });
  const i90 = labels.indexOf(",90");
  const iRest = labels.length - 1;
  const n90 = counts[i90];
  const max = Math.max(...counts);

  const stages = [
    { stage: "FRAGE", text: "Wie enden|Wiener *Preise*?", size: 104, en: "How do prices end in Vienna? We checked every price on our map." },
    { stage: "MESSUNG", text: `${th(total)} Preise.|Nur die *Cent*.`, size: 100, en: `${th(total).replace(".", ",")} prices. We only kept the cents.` },
    { stage: "ERGEBNIS", text: "Jeder vierte|endet auf *,90*.", size: 100, en: `One in four ends in ,90: ${n90} prices.` },
    { stage: "ERGEBNIS", text: "Und *,99*?|Fast nie.", size: 104, en: `The supermarket classic: ${c99} out of ${th(total).replace(".", ",")}. And ${c95} on ,95.` },
    { stage: "FAZIT", text: "4,90 € klingt|nach *4 €*.", size: 104, en: "That's the trick: 4,90 reads like four-something." },
  ];
  const st = stages[idx];
  const step = [0, 1, 2, 2, 3][idx];

  // histogram (blocks 1–3)
  const HX = 80, HW = 920, BASE = 1300, HMAX = 420;
  const slot = HW / labels.length;
  const showHist = !inEnd && idx >= 1 && idx <= 3;
  const histIn = idx === 1 ? 1 : 1;
  const Hist = () => (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: histIn }}>
      <div style={{ position: "absolute", left: HX, top: BASE, width: HW, height: 3, background: BRAND.border as string }} />
      {labels.map((lb, i) => {
        const grow = idx === 1 ? interpolate(rel, [10 + i * 4, 40 + i * 4], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) : 1;
        const h = Math.max(4, (counts[i] / max) * HMAX * grow);
        const hot = (idx === 2 && i === i90) || (idx === 3 && i === iRest);
        const dim = (idx === 2 && i !== i90) || (idx === 3 && i !== iRest);
        const col = hot ? (idx === 2 ? G : P) : i === i90 && idx === 1 ? G : (BRAND.muted as string);
        const pulse = hot ? 1 + 0.04 * Math.sin(rel / 4) : 1;
        return (
          <div key={lb}>
            <div style={{ position: "absolute", left: HX + i * slot + slot * 0.14, width: slot * 0.72, top: BASE - h, height: h, borderRadius: "10px 10px 0 0",
              background: col, opacity: dim ? 0.3 : 0.95, transform: `scaleX(${pulse})`, boxShadow: hot ? `0 0 26px ${g(col, 0.6)}` : "none" }} />
            <div style={{ position: "absolute", left: HX + i * slot - 6, width: slot + 12, top: BASE + 14, textAlign: "center", fontFamily: BRAND.mono, fontWeight: 700, fontSize: i === iRest ? 20 : 24, color: hot ? col : (BRAND.muted as string), opacity: dim ? 0.5 : 1 }}>{lb}</div>
            {(hot || (idx === 1 && grow > 0.95 && (i === i90 || i === labels.indexOf(",50")))) && (
              <div style={{ position: "absolute", left: HX + i * slot - 30, width: slot + 60, top: BASE - h - 58, textAlign: "center", fontFamily: BRAND.mono, fontWeight: 700, fontSize: hot ? 44 : 30, color: hot ? col : (BRAND.text as string) }}>{counts[i]}</div>
            )}
          </div>
        );
      })}
      {idx === 1 && (
        <div style={{ position: "absolute", right: 80, top: 760, fontFamily: BRAND.mono, fontWeight: 700, fontSize: 30, color: BRAND.muted, textAlign: "right" }}>
          gezählt: <span style={{ color: BRAND.text, fontSize: 44 }}>{th(Math.round(interpolate(rel, [10, 70], [0, total], clamp)))}</span>
        </div>
      )}
    </div>
  );

  // price tags (blocks 0, 3, 4)
  const tagIn = sp(rel - 6, { damping: 11, stiffness: 160 });
  const spinCents = String(10 + ((Math.floor(f / 2) * 37) % 90)).padStart(2, "0");

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.bg }}>
      <Backdrop />
      <Sfx at={4} src="maximize_006" volume={0.22} />
      {[0, 1, 2, 3, 4, 5].map((k) => <Sfx key={k} at={10 + k * 8} src="tick_002" volume={0.12} />)}
      <Sfx at={S90[1] + 6} src="switch_002" volume={0.22} />
      {labels.map((_, i) => <Sfx key={`b${i}`} at={S90[1] + 10 + i * 4} src="tick_001" volume={0.1} />)}
      <Sfx at={S90[2] + 6} src="impactPlate_heavy_001" volume={0.22} />
      <Sfx at={S90[2] + 8} src="pluck_002" volume={0.2} />
      <Sfx at={S90[3] + 18} src="glitch_002" volume={0.22} />
      <Sfx at={S90[4] + 6} src="powerUp2" volume={0.18} />
      <Sfx at={E90 + 4} src="glitch_002" volume={0.26} />
      <Sfx at={E90 + 12} src="confirmation_002" volume={0.3} />

      {!inEnd && idx === 0 && (
        <div style={{ position: "absolute", left: 0, width: 1080, top: 820, display: "flex", justifyContent: "center", transform: `scale(${0.8 + 0.2 * Math.min(1, tagIn)}) rotate(${-4 * Math.min(1, tagIn)}deg)`, opacity: Math.min(1, tagIn * 1.5) }}>
          <div style={{ position: "relative" }}>
            <Tag euros="4" cents={`,${spinCents}`} w={640} centsCol={BRAND.yellow as string} />
            {/* magnifier over the cents */}
            <svg width="300" height="300" viewBox="0 0 300 300" style={{ position: "absolute", left: 300, top: -40 }}>
              <circle cx="120" cy="120" r="96" fill={a("#FFFFFF", 0.06)} stroke={BRAND.text as string} strokeWidth="14" />
              <line x1="190" y1="190" x2="270" y2="270" stroke={BRAND.text as string} strokeWidth="26" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      )}
      {showHist && <Hist />}
      {!inEnd && idx === 3 && (
        <div style={{ position: "absolute", left: 0, width: 1080, top: 680, display: "flex", justifyContent: "center", transform: `scale(${0.7 + 0.3 * Math.min(1, tagIn)}) rotate(6deg)`, opacity: Math.min(1, tagIn * 1.5) }}>
          <Tag euros="4" cents=",99" w={360} centsCol={P} strike={rel > 16} />
        </div>
      )}
      {!inEnd && idx === 4 && (
        <div style={{ position: "absolute", left: 0, width: 1080, top: 820, display: "flex", justifyContent: "center", transform: `scale(${0.8 + 0.2 * Math.min(1, tagIn)})`, opacity: Math.min(1, tagIn * 1.5) }}>
          <Tag euros="4" cents=",90" w={640} centsCol={G} dimEuro={1} />
        </div>
      )}
      {!inEnd && <Stage stage={st.stage} step={step} text={st.text} size={st.size} en={st.en} rel={rel} k={idx} />}
      <EndCard f={f} endAt={E90} line="Schon mal ,99 im Lokal gesehen?" sub="Schreib's in die Kommentare" seed="l90" />
      <Chrome f={f} total={LABOR90_FRAMES} inEnd={inEnd} left="PREIS-LABOR · VERSUCH 02"
        footer={`Methode: letzter Preis je Lokal und Produkt auf howmuch.live, Wien, alle Produkte (${th(total)} Preise), nur die Cent gezählt · „Rest“ = ,15 ,35 ,45 ,49 ,75 ,95 ,99 · Stand ${date}`} />
    </AbsoluteFill>
  );
};

// ======================= Versuch 03: Der Seidl-Aufschlag =======================
export type LaborSeidlProps = { theme?: Theme; date: string; n: number; pricier: number; minPct: number; maxPct: number; over20: number; exSeidl: number; exKrug: number; exN: number };
const LS = [72, 102, 108, 120, 96];
const SS = starts(LS);
const ES = SS[4] + LS[4];
export const LABORSEIDL_FRAMES = ES + 96;

const BEER = "#F2B632";
const BeerGlass: React.FC<{ h: number; label: string }> = ({ h, label }) => {
  const w = h * 0.58;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <svg width={w * 1.4} height={h} viewBox={`0 0 ${w * 1.4} ${h}`}>
        <path d={`M${w} ${h * 0.22} C ${w * 1.38} ${h * 0.22}, ${w * 1.38} ${h * 0.72}, ${w} ${h * 0.72}`} fill="none" stroke="#C3CCD6" strokeWidth={w * 0.09} />
        <rect x={4} y={h * 0.16} width={w - 8} height={h * 0.82} rx={w * 0.08} fill={BEER} />
        <rect x={0} y={h * 0.06} width={w} height={h * 0.14} rx={h * 0.06} fill="#FFF8E6" />
        <rect x={4} y={h * 0.04} width={w - 8} height={h * 0.94} rx={w * 0.08} fill="none" stroke="#C3CCD6" strokeWidth="5" />
        <rect x={w * 0.14} y={h * 0.24} width={w * 0.1} height={h * 0.62} rx="4" fill="#FFFFFF" opacity="0.4" />
      </svg>
      <div style={{ fontFamily: BRAND.mono, fontWeight: 700, fontSize: 30, color: BRAND.text, marginTop: 10 }}>{label}</div>
    </div>
  );
};

export const LaborSeidl: React.FC<LaborSeidlProps> = ({ theme = "dark", date, n, pricier, minPct, maxPct, over20, exSeidl, exKrug, exN }) => {
  applyTheme(theme);
  useFonts();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const G = BRAND.green as string;
  const P = BRAND.pink as string;
  const idx = Math.max(0, SS.filter((t) => f >= t).length - 1);
  const rel = f - SS[idx];
  const inEnd = f >= ES;
  const sp = (fr: number, cfg = { damping: 12, stiffness: 180 }) => spring({ frame: fr, fps, config: cfg });
  const sL = exSeidl / 0.3;
  const kL = exKrug / 0.5;

  const stages = [
    { stage: "FRAGE", text: "Seidl oder Krügerl:|was ist *billiger*?", size: 92, en: "Seidl or Krügerl: which one is cheaper per litre?" },
    { stage: "MESSUNG", text: `*${n}* Lokale|mit beiden Preisen.`, size: 96, en: `${n} places list both. Same place, same menu, same day.` },
    { stage: "ERGEBNIS", text: `*${pricier} von ${n}*:|Seidl teurer pro Liter.`, size: 88, en: "At every single one, the small glass costs more per litre." },
    { stage: "ERGEBNIS", text: `Bis zu *${maxPct} %*|mehr pro Liter.`, size: 100, en: `From ${minPct} % to ${maxPct} % more. At ${over20} places, over 20 %.` },
    { stage: "FAZIT", text: "Pro Liter gewinnt|das *Krügerl*.", size: 100, en: "Per litre, the big one wins. Every time." },
  ];
  const st = stages[idx];
  const step = [0, 1, 2, 2, 3][idx];

  // block 0: balance scale with the two glasses
  const tilt = idx === 0 ? interpolate(rel, [20, 50], [0, 7], { ...clamp, easing: Easing.inOut(Easing.cubic) }) : 0;
  const scaleIn = sp(rel - 4, { damping: 13, stiffness: 150 });

  // blocks 1–2: one dot per place
  const cols = 14;
  const cell = 62;
  const gx = 540 - (cols * cell) / 2 + cell / 2;
  const gy = 760;

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.bg }}>
      <Backdrop />
      <Sfx at={4} src="maximize_006" volume={0.22} />
      <Sfx at={22} src="switch_002" volume={0.2} />
      {Array.from({ length: 8 }, (_, k) => <Sfx key={`d${k}`} at={SS[1] + 10 + k * 6} src="tick_002" volume={0.1} />)}
      {Array.from({ length: 8 }, (_, k) => <Sfx key={`p${k}`} at={SS[2] + 8 + k * 6} src="tick_001" volume={0.12} />)}
      <Sfx at={SS[2] + 60} src="impactPlate_heavy_001" volume={0.22} />
      <Sfx at={SS[3] + 10} src="powerUp2" volume={0.18} />
      <Sfx at={SS[3] + 40} src="pluck_002" volume={0.2} />
      <Sfx at={SS[4] + 6} src="maximize_006" volume={0.2} />
      <Sfx at={ES + 4} src="glitch_002" volume={0.26} />
      <Sfx at={ES + 12} src="confirmation_002" volume={0.3} />

      {!inEnd && idx === 0 && (
        <div style={{ position: "absolute", left: 0, top: 790, width: 1080, height: 560, opacity: Math.min(1, scaleIn * 1.5), transform: `translateY(${(1 - Math.min(1, scaleIn)) * 80}px)` }}>
          <div style={{ position: "absolute", left: 532, top: 120, width: 16, height: 350, background: "#8D95A3", borderRadius: 8 }} />
          <div style={{ position: "absolute", left: 420, top: 460, width: 240, height: 24, background: "#8D95A3", borderRadius: 12 }} />
          <div style={{ position: "absolute", left: 160, top: 110, width: 760, height: 16, background: "#AEB8C4", borderRadius: 8, transform: `rotate(${tilt}deg)`, transformOrigin: "380px 8px" }}>
            {/* left pan: Seidl, right pan: Krügerl */}
            <div style={{ position: "absolute", left: -10, top: -250, width: 260, display: "flex", justifyContent: "center", transform: `rotate(${-tilt}deg)` }}><BeerGlass h={180} label="0,3 l" /></div>
            <div style={{ position: "absolute", left: 510, top: -310, width: 260, display: "flex", justifyContent: "center", transform: `rotate(${-tilt}deg)` }}><BeerGlass h={240} label="0,5 l" /></div>
          </div>
          <div style={{ position: "absolute", left: 120, top: 496, width: 340, textAlign: "center", fontFamily: BRAND.heading, fontWeight: 700, fontSize: 44, color: BRAND.text }}>Seidl</div>
          <div style={{ position: "absolute", left: 620, top: 496, width: 340, textAlign: "center", fontFamily: BRAND.heading, fontWeight: 700, fontSize: 44, color: BRAND.text }}>Krügerl</div>
        </div>
      )}

      {!inEnd && (idx === 1 || idx === 2) && (
        <>
          {Array.from({ length: n }, (_, k) => {
            const cx = gx + (k % cols) * cell;
            const cy = gy + Math.floor(k / cols) * cell;
            const appear = idx === 1 ? sp(rel - 8 - k * 0.5, { damping: 12, stiffness: 240 }) : 1;
            const flip = idx === 2 ? interpolate(rel, [8 + k * 0.45, 12 + k * 0.45], [0, 1], clamp) : 0;
            const col = flip > 0.5 ? P : (BRAND.muted as string);
            return <div key={k} style={{ position: "absolute", left: cx - 22, top: cy - 22, width: 44, height: 44, borderRadius: 22, background: col, opacity: Math.min(1, appear * 1.5) * (flip > 0.5 ? 1 : 0.55),
              transform: `scale(${Math.min(1.1, appear) * (1 + 0.25 * Math.sin(Math.PI * flip))})`, boxShadow: flip > 0.5 ? `0 0 14px ${g(P, 0.5)}` : "none" }} />;
          })}
          <div style={{ position: "absolute", left: 80, top: gy + Math.ceil(n / cols) * cell + 10, fontFamily: BRAND.mono, fontWeight: 700, fontSize: 28, color: BRAND.muted }}>
            {idx === 1 ? "● = 1 Lokal · one place" : <><span style={{ color: P }}>●</span> Seidl teurer pro Liter · Seidl pricier per litre</>}
          </div>
        </>
      )}

      {!inEnd && idx >= 3 && (
        <div style={{ position: "absolute", left: 80, top: 720, width: 920, opacity: Math.min(1, sp(rel - 4) * 1.5) }}>
          <div style={{ fontFamily: BRAND.mono, fontWeight: 700, fontSize: 26, letterSpacing: 4, color: BRAND.muted }}>BEISPIEL · {exN} LOKALE MIT GENAU DIESEN PREISEN</div>
          {[
            { name: "Seidl 0,3 l", price: exSeidl, perL: sL, col: P },
            { name: "Krügerl 0,5 l", price: exKrug, perL: kL, col: G },
          ].map((r, i) => {
            const p = sp(rel - 10 - i * 14, { damping: 16, stiffness: 120 });
            return (
              <div key={i} style={{ marginTop: 36 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontFamily: BRAND.heading, fontWeight: 700, fontSize: 46, color: BRAND.text }}>{r.name} <span style={{ fontFamily: BRAND.mono, fontSize: 36, color: BRAND.muted }}>{eu(r.price)} €</span></span>
                  <span style={{ fontFamily: BRAND.mono, fontWeight: 700, fontSize: 54, color: r.col }}>{eu(r.perL)} €/l</span>
                </div>
                <div style={{ height: 40, width: (r.perL / sL) * 900 * Math.min(1, p), borderRadius: 20, background: r.col, marginTop: 12, boxShadow: `0 0 18px ${g(r.col, 0.35)}` }} />
              </div>
            );
          })}
          <div style={{ marginTop: 40, fontFamily: BRAND.heading, fontWeight: 700, fontSize: 44, color: P, opacity: interpolate(rel, [40, 52], [0, 1], clamp) }}>
            +{Math.round((sL / kL - 1) * 100)} % pro Liter im Seidl
          </div>
        </div>
      )}

      {!inEnd && <Stage stage={st.stage} step={step} text={st.text} size={st.size} en={st.en} rel={rel} k={idx} />}
      <EndCard f={f} endAt={ES} line="Team Seidl oder Team Krügerl?" sub="Schreib's in die Kommentare" seed="lsd" />
      <Chrome f={f} total={LABORSEIDL_FRAMES} inEnd={inEnd} left="PREIS-LABOR · VERSUCH 03"
        footer={`Methode: Lokale mit Seidl- und Krügerl-Preis vom selben Tag auf howmuch.live (${n}), letzter Preis je Lokal · Seidl = 0,3 l, Krügerl = 0,5 l gerechnet · Preise 2025–2026 · Stand ${date}`} />
    </AbsoluteFill>
  );
};
