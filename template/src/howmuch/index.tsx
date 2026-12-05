import { reframe } from "./Reframe";
import React from "react";
import { Composition, registerRoot } from "remotion";
import { PriceVideo, PRICE_VIDEO_FRAMES } from "./PriceVideo";
import { WEEK } from "./data-week";
import { GapMap, GAP_FRAMES } from "./GapMap";
import { MonthlyMap, MONTHLY_FRAMES } from "./MonthlyMap";
import { ClaimCard, CLAIM_FRAMES } from "./ClaimCard";
import { CheapestMap, CHEAPEST_FRAMES } from "./CheapestMap";
import { PriceQuiz, QUIZ_FRAMES } from "./PriceQuiz";
import { ReceiptFact, RECEIPT_FRAMES } from "./ReceiptFact";
import { TierList, TIER_FRAMES } from "./TierList";
import { AppIntro, INTRO_FRAMES } from "./AppIntro";
import { Series } from "remotion";
import { HigherLower, hlSchedule } from "./HigherLower";
import { withVoice } from "./Voice";
import { AppExplainer, explainerSchedule } from "./AppExplainer";
import { WhyMap, whySchedule } from "./WhyMap";
import { MotionIntro, motionSchedule } from "./MotionIntro";
import { MotionBusiness, businessSchedule } from "./MotionBusiness";
import { InnenAussen, LeereKarte, innenSchedule, leereSchedule } from "./MapFilms";
import { MelangeChallenge, MELANGE_FRAMES } from "./MelangeChallenge";
import { WuerstelBoard, WUERSTEL_FRAMES } from "./WuerstelBoard";
import { Facts5 } from "./Facts5";
import { Lexikon } from "./Lexikon";
import { ProLiter, LITER_FRAMES } from "./ProLiter";
import { Labor90, LABOR90_FRAMES, LaborSeidl, LABORSEIDL_FRAMES } from "./PreisLabor";
import { MapDive, diveSchedule } from "./MapDive";
import { MapFill, FILL_FRAMES } from "./MapFill";
import { DinnerReceipts, DINNER_FRAMES } from "./DinnerReceipts";
import { UnderX, UNDER_FRAMES } from "./UnderX";
import { AustriaMonthly, AUSTRIA_FRAMES } from "./AustriaMonthly";
import { COPY_NEUBAU, COPY_FUENFHAUS, COPY_WEISSER, COPY_DOENER, COPY_CAPPUCCINO, COPY_BURGER, COPY_SCHNITZEL, COPY_LATTE } from "./copy-week";

const V: { id: string; points: typeof WEEK.NEUBAU; copy: typeof COPY_NEUBAU; voice?: string }[] = [
  { id: "Neubau", points: WEEK.NEUBAU, copy: COPY_NEUBAU },
  { id: "Fuenfhaus", points: WEEK.FUENFHAUS, copy: COPY_FUENFHAUS, voice: "price-fuenfhaus" },
  { id: "Weisser", points: WEEK.WEISSER, copy: COPY_WEISSER },
  { id: "Doener", points: WEEK.KEBAB, copy: COPY_DOENER },
  { id: "Cappuccino", points: WEEK.CAPPUCCINO, copy: COPY_CAPPUCCINO },
  { id: "Burger", points: WEEK.BURGER, copy: COPY_BURGER },
  { id: "Schnitzel", points: WEEK.SCHNITZEL, copy: COPY_SCHNITZEL, voice: "price-schnitzel" },
  { id: "Latte", points: WEEK.LATTE, copy: COPY_LATTE, voice: "price-latte" },
];

// Voiced versions (11 Nov 2026): same format + voice lines from data/voice/<set>.json (scripts/voice.py)
const PRICE_VOICED: Record<string, typeof PriceVideo> = {
  "price-fuenfhaus": withVoice(PriceVideo, "price-fuenfhaus") as typeof PriceVideo,
  "price-schnitzel": withVoice(PriceVideo, "price-schnitzel") as typeof PriceVideo,
  "price-latte": withVoice(PriceVideo, "price-latte") as typeof PriceVideo,
};
const ReceiptHotChocolateV = withVoice(ReceiptFact, "receipt-chocolat");
const ClaimBarV = withVoice(ClaimCard, "claim-bar");
const QuizCappuccinoV = withVoice(PriceQuiz, "quiz-cappuccino");
const UnderDoenerV = withVoice(UnderX, "under-doener");
const UnderEspressoV = withVoice(UnderX, "under-espresso");
const UnderCappuccinoV = withVoice(UnderX, "under-cappuccino");
const TierKruegerlV = withVoice(TierList, "tier-kruegerl");
const CheapestSchnitzelV = withVoice(CheapestMap, "cheapest-schnitzel");
const TierEspressoIntroV = withVoice(() => (
  <Series>
    <Series.Sequence durationInFrames={INTRO_FRAMES}>
      <AppIntro theme="dark" label="WIEN · ESPRESSO · TIER LIST" hook={["Every Bezirk,", "ranked by its", "cheapest *espresso*."]} hookDe="Jeder Bezirk, nach seinem billigsten Espresso." chip="☕ COFFEE · REAL PRICES" />
    </Series.Sequence>
    <Series.Sequence durationInFrames={TIER_FRAMES}>
      <TierList theme="dark" set="ESPRESSO" item="espresso" itemDe="Espresso" label="WIEN · ESPRESSO" cut={[2.0, 2.5, 3.0]} ctaSub="📩 Send this to someone from a C Bezirk" />
    </Series.Sequence>
  </Series>
), "tier-espresso-intro");

const Root: React.FC = () => (
  <>
    {V.map((v) => (
      <Composition key={v.id} id={v.id} component={reframe(v.voice ? PRICE_VOICED[v.voice] : PriceVideo)} durationInFrames={PRICE_VIDEO_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ points: v.points, copy: v.copy }} />
    ))}
    <Composition id="GapMap" component={reframe(GapMap)} durationInFrames={GAP_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ theme: "light" as const }} />
    <Composition id="Monthly" component={reframe(MonthlyMap)} durationInFrames={MONTHLY_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ theme: "dark" as const }} />
    <Composition id="ClaimBar" component={reframe(ClaimBarV)} durationInFrames={CLAIM_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, venue: { en: "bar", de: "Lokal" }, item: "Krügerl 0,5 l", price: "4,90 €", bezirk: "Neubau · 1070" }} />
    <Composition id="ClaimCafe" component={reframe(ClaimCard)} durationInFrames={CLAIM_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "light" as const, venue: { en: "café", de: "Café" }, item: "Cappuccino", price: "4,20 €", bezirk: "Alsergrund · 1090" }} />
    <Composition id="CheapestKruegerl" component={reframe(CheapestMap)} durationInFrames={CHEAPEST_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, set: "KRUEGERL" as const, item: "Krügerl", itemDe: "Krügerl", label: "WIEN · KRÜGERL 0,5 L" }} />
    <Composition id="CheapestCappuccino" component={reframe(CheapestMap)} durationInFrames={CHEAPEST_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "light" as const, set: "CAPPUCCINO" as const, item: "cappuccino", itemDe: "Cappuccino", label: "WIEN · CAPPUCCINO" }} />
    {/* Monthly recap, all Austria (from Dec 2026) */}
    <Composition id="AustriaMonthly" component={reframe(AustriaMonthly)} durationInFrames={AUSTRIA_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ theme: "dark" as const }} />
    {/* November 2026 maps (no alcohol, TikTok + Instagram) */}
    <Composition id="CheapestSchnitzel" component={reframe(CheapestSchnitzelV)} durationInFrames={CHEAPEST_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, set: "SCHNITZEL" as const, item: "Schnitzel", itemDe: "Schnitzel", label: "WIEN · SCHNITZEL MIT SALAT" }} />
    <Composition id="CheapestPizza" component={reframe(CheapestMap)} durationInFrames={CHEAPEST_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "light" as const, set: "PIZZA" as const, item: "pizza", itemDe: "Pizza", label: "WIEN · PIZZA" }} />
    <Composition id="CheapestEspresso" component={reframe(CheapestMap)} durationInFrames={CHEAPEST_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, set: "ESPRESSO" as const, item: "espresso", itemDe: "Espresso", label: "WIEN · ESPRESSO" }} />
    <Composition id="CheapestBurger" component={reframe(CheapestMap)} durationInFrames={CHEAPEST_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "light" as const, set: "BURGER" as const, item: "burger", itemDe: "Burger", label: "WIEN · BURGER" }} />
    <Composition id="QuizSchnitzel" component={reframe(PriceQuiz)} durationInFrames={QUIZ_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "light" as const, label: "QUIZ · WIEN · SCHNITZEL", question: ["The *priciest*", "Schnitzel in Vienna?"], questionDe: "Das teuerste Schnitzel in Wien?",
        options: ["24,90 €", "32,90 €", "39,90 €"], answer: 2, answerLine: "39,90 € for one Schnitzel.", answerDe: "39,90 € für ein Schnitzel.", cheapest: "10,90 €", n: 50, item: "Schnitzel", itemDe: "Schnitzel" }} />
    {/* Surprising facts (receipt) + tier lists, 5 Nov 2026 data */}
    <Composition id="ReceiptCappuccino" component={reframe(ReceiptFact)} durationInFrames={RECEIPT_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, label: "WIEN · CAPPUCCINO", hook: ["Cheapest *and* priciest", "cappuccino in Vienna:", "same Bezirk?"], hookDe: "Billigster und teuerster Cappuccino: selber Bezirk?",
        lines: [{ label: "CAPPUCCINO", sub: "cheapest in Vienna · billigster", price: "2,30 €", tone: "green" as const }, { label: "CAPPUCCINO", sub: "priciest in Vienna · teuerster", price: "7,50 €", tone: "pink" as const }],
        stampTop: "SAME BEZIRK", stampMain: "INNERE STADT", totalLabel: "DIFFERENCE", total: "+226 %", punch: ["Same Bezirk.", "*3×* the price."], punchDe: "Gleicher Bezirk. Dreifacher Preis.",
        cta: "Where's the *2,30\u00a0€* one?", ctaDe: "Wo gibt's den Cappuccino um 2,30 €?", ctaSub: "📩 Send this to your coffee buddy", footer: "latest price per place · 119 places · 5 Nov 2026" }} />
    <Composition id="ReceiptHotChocolate" component={reframe(ReceiptHotChocolateV)} durationInFrames={RECEIPT_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "light" as const, label: "WIEN · HEISSE SCHOKOLADE", hook: ["Hot chocolate in Vienna:", "how much is *too* much?"], hookDe: "Heiße Schokolade: Wie viel ist zu viel?",
        lines: [{ label: "HOT CHOCOLATE", sub: "cheapest in Vienna · billigste", price: "1,90 €", tone: "green" as const }, { label: "HOT CHOCOLATE", sub: "priciest in Vienna · teuerste", price: "8,50 €", tone: "pink" as const }],
        stampTop: "SAME BEZIRK", stampMain: "INNERE STADT", totalLabel: "DIFFERENCE", total: "+347 %", punch: ["Same cup.", "*4,5×* the price."], punchDe: "Gleiche Tasse. 4,5-facher Preis.",
        cta: "Where's the *1,90\u00a0€* one?", ctaDe: "Wo gibt's die heiße Schokolade um 1,90 €?", ctaSub: "📩 Send this to whoever is always cold", footer: "latest price per place · 29 places · 5 Nov 2026" }} />
    <Composition id="ReceiptSchnitzel" component={reframe(ReceiptFact)} durationInFrames={RECEIPT_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, label: "WIEN · SCHNITZEL MIT SALAT", hook: ["*1* Schnitzel or *3*?", "Same money."], hookDe: "1 Schnitzel oder 3? Gleiches Geld.",
        lines: [{ label: "1 × SCHNITZEL", sub: "priciest in Vienna · teuerstes", price: "39,90 €", tone: "pink" as const }, { label: "3 × SCHNITZEL", sub: "cheapest in Vienna · billigstes", price: "32,70 €", tone: "green" as const }],
        stampTop: "SAME MONEY", stampMain: "3 SCHNITZEL", totalLabel: "CHANGE · RÜCKGELD", total: "7,20 €", punch: ["Same money.", "*3* Schnitzel."], punchDe: "Gleiches Geld. 3 Schnitzel.",
        cta: "Where's the *10,90\u00a0€* one?", ctaDe: "Wo gibt's das Schnitzel um 10,90 €?", ctaSub: "📩 Send this to your Schnitzel crew", footer: "with salad · latest price per place · 53 places · 5 Nov 2026" }} />
    <Composition id="TierEspresso" component={reframe(TierList)} durationInFrames={TIER_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, set: "ESPRESSO" as const, item: "espresso", itemDe: "Espresso", label: "WIEN · ESPRESSO", cut: [2.0, 2.5, 3.0] as [number, number, number], ctaSub: "📩 Send this to someone from a C Bezirk" }} />
    <Composition id="TierKruegerl" component={reframe(TierKruegerlV)} durationInFrames={TIER_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "light" as const, set: "KRUEGERL" as const, item: "Krügerl", itemDe: "Krügerl", label: "WIEN · KRÜGERL 0,5 L", cut: [4.4, 4.5, 5.0] as [number, number, number], ctaSub: "📩 Send this to your Krügerl crew" }} />
    {/* German-first test for TikTok (17-21 Nov 2026): German big, English small */}
    <Composition id="ReceiptHotChocolateDe" component={reframe(ReceiptFact)} durationInFrames={RECEIPT_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "light" as const, label: "WIEN · HEISSE SCHOKOLADE", hook: ["Heiße Schokolade in Wien:", "wie viel ist *zu* viel?"], hookDe: "Hot chocolate in Vienna: how much is too much?",
        lines: [{ label: "HEISSE SCHOKO", sub: "billigste in Wien · cheapest", price: "1,90 €", tone: "green" as const }, { label: "HEISSE SCHOKO", sub: "teuerste in Wien · priciest", price: "8,50 €", tone: "pink" as const }],
        stampTop: "GLEICHER BEZIRK", stampMain: "INNERE STADT", totalLabel: "UNTERSCHIED", total: "+347 %", punch: ["Gleiche Tasse.", "*4,5×* der Preis."], punchDe: "Same cup. 4,5× the price.",
        cta: "Wo gibt's die um *1,90\u00a0€*?", ctaDe: "Where's the 1,90 € one?", ctaSub: "📩 Schick das wem, dem immer kalt ist", footer: "letzter Preis pro Lokal · 29 Lokale · 10. Nov. 2026" }} />
    <Composition id="ReceiptSchnitzelDe" component={reframe(ReceiptFact)} durationInFrames={RECEIPT_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, label: "WIEN · SCHNITZEL MIT SALAT", hook: ["*1* Schnitzel oder *3*?", "Gleiches Geld."], hookDe: "1 Schnitzel or 3? Same money.",
        lines: [{ label: "1 × SCHNITZEL", sub: "teuerstes in Wien · priciest", price: "39,90 €", tone: "pink" as const }, { label: "3 × SCHNITZEL", sub: "billigstes in Wien · cheapest", price: "32,70 €", tone: "green" as const }],
        stampTop: "GLEICHES GELD", stampMain: "3 SCHNITZEL", totalLabel: "RÜCKGELD · CHANGE", total: "7,20 €", punch: ["Gleiches Geld.", "*3* Schnitzel."], punchDe: "Same money. 3 Schnitzel.",
        cta: "Wo gibt's das um *10,90\u00a0€*?", ctaDe: "Where's the 10,90 € one?", ctaSub: "📩 Schick das deiner Schnitzel-Runde", footer: "mit Salat · letzter Preis pro Lokal · 53 Lokale · 10. Nov. 2026" }} />
    <Composition id="QuizSchnitzelDe" component={reframe(PriceQuiz)} durationInFrames={QUIZ_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "light" as const, lang: "de" as const, label: "QUIZ · WIEN · SCHNITZEL", question: ["Das *teuerste*", "Schnitzel in Wien?"], questionDe: "The priciest Schnitzel in Vienna?",
        options: ["24,90 €", "32,90 €", "39,90 €"], answer: 2, answerLine: "39,90 € für ein Schnitzel.", answerDe: "39,90 € for one Schnitzel.", cheapest: "10,90 €", n: 53, item: "Schnitzel", itemDe: "Schnitzel" }} />
    {/* Real app map as a 2 s opener, then the tier list (test, 10 Nov 2026) */}
    <Composition id="TierEspressoIntro" durationInFrames={INTRO_FRAMES + TIER_FRAMES} fps={30} width={1080} height={1920}
      component={reframe(TierEspressoIntroV)} />
    {/* November 2026 Krügerl challenge */}
    <Composition id="GapKruegerl" component={reframe(GapMap)} durationInFrames={GAP_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, mode: "kruegerl" as const, date: "23 Oct 2026" }} />
    <Composition id="ChallengeKruegerl" component={reframe(CheapestMap)} durationInFrames={CHEAPEST_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, set: "KRUEGERL" as const, item: "Krügerl", itemDe: "Krügerl", label: "WIEN · KRÜGERL 0,5 L", challenge: true }} />
    <Composition id="QuizCappuccino" component={reframe(QuizCappuccinoV)} durationInFrames={QUIZ_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "light" as const, label: "QUIZ · WIEN · CAPPUCCINO", question: ["The *priciest*", "cappuccino in Vienna?"], questionDe: "Der teuerste Cappuccino in Wien?",
        options: ["4,50 €", "6,00 €", "7,50 €"], answer: 2, answerLine: "7,50 € for one cappuccino.", answerDe: "7,50 € für einen Cappuccino.", cheapest: "2,30 €", n: 120, item: "cappuccino", itemDe: "Cappuccino" }} />
    {/* Long formats (10 Nov 2026): game, map dive, two bills, map filling up */}
    <Composition id="HigherLower1" component={reframe(HigherLower)} fps={30} width={1080} height={1920} durationInFrames={hlSchedule(5, "higherlower").total}
      calculateMetadata={({ props }) => ({ durationInFrames: hlSchedule(props.rounds.length, props.voice).total })}
      defaultProps={{ theme: "dark" as const, voice: "higherlower" as string | undefined, footer: "Lowest / highest price found on howmuch.live · latest price per place · Vienna · 10 Nov 2026",
        rounds: [
          { kind: "cheapest" as const, item: "espresso", itemDe: "Der billigste Espresso", note: "119 places", ref: 2, real: 1.8 },
          { kind: "priciest" as const, item: "hot chocolate", itemDe: "Die teuerste heiße Schokolade", note: "29 places", ref: 6, real: 8.5 },
          { kind: "cheapest" as const, item: "Schnitzel", itemDe: "Das billigste Schnitzel", note: "53 places", ref: 12, real: 10.9 },
          { kind: "priciest" as const, item: "cappuccino", itemDe: "Der teuerste Cappuccino", note: "120 places", ref: 7, real: 7.5 },
          { kind: "priciest" as const, item: "Schnitzel", itemDe: "Das teuerste Schnitzel", note: "53 places", ref: 35, real: 39.9 },
        ] }} />
    <Composition id="DiveCappuccino" component={reframe(MapDive)} fps={30} width={1080} height={1920} durationInFrames={diveSchedule(6, "mapdive").total}
      calculateMetadata={({ props }) => ({ durationInFrames: diveSchedule(props.waypoints.length, props.voice).total })}
      defaultProps={{ theme: "dark" as const, voice: "mapdive" as string | undefined, label: "WIEN · CAPPUCCINO", hook: ["One city.", "One *cappuccino*.", "Watch the price drop."], hookDe: "Eine Stadt. Ein Cappuccino. Der Preis fällt.",
        waypoints: [
          { lat: 48.2039, lng: 16.3698, price: 7.5, bezirk: 1 }, { lat: 48.2234, lng: 16.3518, price: 5.8, bezirk: 9 }, { lat: 48.2241, lng: 16.3134, price: 4.9, bezirk: 17 },
          { lat: 48.1993, lng: 16.3189, price: 4.1, bezirk: 15 }, { lat: 48.19, lng: 16.3428, price: 3.4, bezirk: 6 }, { lat: 48.2136, lng: 16.362, price: 2.3, bezirk: 1 },
        ],
        end: ["Where *exactly*?", "It's on the map."], endDe: "Wo genau? Steht auf der Karte.", footer: "Real cappuccino prices · latest price per place · 120 places · 10 Nov 2026 · HOW MUCH?!" }} />
    <Composition id="DinnerSchnitzel" component={reframe(DinnerReceipts)} durationInFrames={DINNER_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, label: "WIEN · SCHNITZEL + KRÜGERL", hook: ["Same dinner.", "*Two* bills."], hookDe: "Gleiches Abendessen. Zwei Rechnungen.",
        left: { tag: "6. BEZIRK", tagSub: "MARIAHILF", lines: [{ label: "1 × SCHNITZEL", sub: "mit Salat", price: "10,90" }, { label: "1 × KRÜGERL", sub: "0,5 l", price: "5,10" }], total: "16,00 €" },
        right: { tag: "1. BEZIRK", tagSub: "INNERE STADT", lines: [{ label: "1 × SCHNITZEL", sub: "mit Salat", price: "35,70" }, { label: "1 × KRÜGERL", sub: "0,5 l", price: "6,90" }], total: "42,60 €" },
        stampTop: "SAME ORDER · SELBE BESTELLUNG", stampMain: "+26,60 €", punch: ["Same dinner.", "*26,60 €* apart."], punchDe: "Gleiches Essen. 26,60 € Unterschied.",
        cta: "Where's the *16 €* dinner?", ctaDe: "Wo gibt's das Abendessen um 16 €?", ctaSub: "📩 Send this to whoever pays next time", footer: "Schnitzel with salad + Krügerl 0,5 l at the same place · 30 places · 10 Nov 2026" }} />
    <Composition id="MapFill" component={reframe(MapFill)} durationInFrames={FILL_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, label: "WIEN · THE MAP SO FAR", hook: ["Every dot:", "a *real* price."], hookDe: "Jeder Punkt: ein echter Preis.", counterLabel: "places with a real price", counterDe: "Lokale mit echtem Preis",
        end: ["Is *your* street", "on the map?"], endDe: "Ist deine Straße schon dabei?", ctaSub: "Add the price you paid · Trag deinen Preis ein" }} />
    {/* "Still under X €?" — one dot per place, counted against a limit (11 Nov 2026) */}
    <Composition id="UnderDoener" component={reframe(UnderDoenerV)} durationInFrames={UNDER_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, label: "WIEN · DÖNER", hook: ["A Döner for", "under *5 €*.", "Does it still exist?"], hookDe: "Döner unter 5 €. Gibt's den noch?", limit: 5,
        prices: [3.9, 4.3, 4.5, 4.5, 4.5, 4.5, 4.5, 5, 5, 5, 5, 5, 5.2, 5.5, 5.9, 5.9, 5.9, 5.9, 5.99, 6, 6.5, 6.5, 6.5, 6.5, 6.9, 7.5, 7.9, 8.5],
        where: ["All in 3 Bezirke:", "*15.* · *16.* · *20.*"], resultDe: "Nur 7 von 28 Lokalen. Alle im 15., 16. und 20. Bezirk.",
        twist: ["Last checked", "in *spring*.", "Still true?"], twistDe: "Zuletzt im Frühjahr geprüft. Stimmt's noch?",
        end: ["Which *7*?", "They're on the map."], endDe: "Welche 7? Steht auf der Karte.", ctaSub: "Price changed? Fix it · Preis geändert? Korrigier ihn",
        footer: "Döner sandwich · latest price per place · 28 places · prices added Mar–Nov 2026 · HOW MUCH?!" }} />
    <Composition id="UnderEspresso" component={reframe(UnderEspressoV)} durationInFrames={UNDER_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, label: "WIEN · ESPRESSO", hook: ["An espresso for", "under *2,50\u00a0€*.", "Does it still exist?"], hookDe: "Espresso unter 2,50 €. Gibt's den noch?", limit: 2.5,
        prices: [1.8,1.9,1.9,2,2,2.3,2.3,2.3,2.4,2.5,2.5,2.5,2.6,2.6,2.6,2.7,2.8,2.8,2.8,2.8,2.8,2.8,2.8,2.8,2.8,2.8,2.8,2.8,2.8,2.9,2.9,2.9,2.9,2.9,2.9,2.9,2.9,2.9,2.9,2.9,2.9,2.9,2.9,2.9,2.9,3,3,3,3,3,3,3,3,3,3,3,3.1,3.1,3.1,3.1,3.1,3.1,3.1,3.1,3.15,3.2,3.2,3.2,3.2,3.2,3.2,3.2,3.2,3.2,3.2,3.2,3.2,3.2,3.2,3.2,3.2,3.3,3.3,3.3,3.3,3.3,3.3,3.4,3.4,3.4,3.4,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.6,3.6,3.7,3.7,3.8,3.8,3.8,3.9,3.9,3.9,4.2,4.2,4.3,4.4,4.5,4.5,4.7],
        where: ["In 5 Bezirke:", "*1.* · *6.* · *7.* · *8.* · *16.*"], resultDe: "Nur 9 von 119 Lokalen, in 5 Bezirken.",
        twist: ["Only *4* checked", "in the last 3 months.", "Still true?"], twistDe: "Nur 4 in den letzten 3 Monaten geprüft.",
        end: ["Which *9*?", "They're on the map."], endDe: "Welche 9? Steht auf der Karte.", ctaSub: "Price changed? Fix it · Preis geändert? Korrigier ihn",
        footer: "Espresso · latest price per place · 119 places · prices added Jul 2025–Nov 2026 · HOW MUCH?!" }} />
    {/* Counter "cappuccino still under 4 €?" (2 Dec 2026), previous reading 11 Nov: 25/120 */}
    <Composition id="UnderCappuccino" component={reframe(UnderCappuccinoV)} durationInFrames={UNDER_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, label: "WIEN · CAPPUCCINO / MELANGE", hook: ["A cappuccino for", "under *4\u00a0€*.", "Does it still exist?"], hookDe: "Cappuccino unter 4 €. Gibt's den noch?", limit: 4,
        prices: [2.3,2.8,3,3.4,3.5,3.5,3.5,3.5,3.6,3.6,3.6,3.7,3.8,3.8,3.8,3.8,3.9,3.9,3.9,3.9,3.9,3.9,3.9,3.9,3.9,3.95,4,4.1,4.1,4.1,4.1,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.3,4.3,4.3,4.3,4.3,4.3,4.3,4.3,4.3,4.3,4.3,4.3,4.4,4.4,4.4,4.4,4.4,4.4,4.4,4.4,4.4,4.5,4.5,4.5,4.5,4.5,4.5,4.5,4.5,4.5,4.5,4.6,4.6,4.6,4.6,4.6,4.6,4.6,4.6,4.6,4.6,4.6,4.6,4.6,4.7,4.8,4.8,4.8,4.8,4.8,4.8,4.9,4.9,4.9,4.9,4.9,5,5,5,5.1,5.1,5.1,5.1,5.2,5.2,5.2,5.5,5.5,5.6,5.7,5.8,5.9,5.9,6.5,6.5,6.5,6.9,6.9,6.9,6.9,6.9,7.5],
        where: ["In 8 Bezirke:", "*1.* · *3.* · *6.* · *7.* · *8.* · *9.* · *15.* · *16.*"], resultDe: "26 von 121 Lokalen, in 8 Bezirken.",
        twist: ["Only *7* checked", "in the last 3 months.", "Still true?"], twistDe: "Nur 7 in den letzten 3 Monaten geprüft.",
        end: ["Which *26*?", "They're on the map."], endDe: "Welche 26? Steht auf der Karte.", ctaSub: "Melange-Challenge: check yours · Preis geändert? Korrigier ihn",
        footer: "Cappuccino / Melange · latest price per place · 121 places · prices added Jun 2025–Nov 2026 · HOW MUCH?!",
        before: { label: "11 Nov", under: 25, n: 120 } }} />
    {/* "What is HOW MUCH?!" explainer built on real crops of the app (11 Nov 2026) */}
    <Composition id="AppExplainer" component={reframe(AppExplainer)} durationInFrames={explainerSchedule().total} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, prices: "1.600+", ctaSub: "No app to install · Kein Download nötig" }} />
    {/* "Why this map exists" (11 Nov 2026) */}
    <Composition id="WhyMap" component={reframe(WhyMap)} durationInFrames={whySchedule().total} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, label: "WHY THIS MAP EXISTS", item: "cappuccino", low: "2,30\u00a0€", high: "7,50\u00a0€", where: "CAPPUCCINO · 1. BEZIRK", footer: "Lowest and highest cappuccino price found, both in the 1st · 120 cafés" }} />
    {/* Motion-design concept film (17 Nov 2026) */}
    <Composition id="MotionIntro" component={reframe(MotionIntro)} durationInFrames={motionSchedule().total} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, low: 2.3, high: 7.5, places: "260+", prices: "1600+", item: "cappuccino" }} />
    {/* Motion-design film for venue owners: claim your page + Pro beta (17 Nov 2026) */}
    <Composition id="MotionBusiness" component={reframe(MotionBusiness)} durationInFrames={businessSchedule().total} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, places: "260+" }} />
    {/* The same two films, all in German: text on screen + German voice (17 Nov 2026) */}
    <Composition id="MotionIntroDe" component={reframe(MotionIntro)} durationInFrames={motionSchedule("de").total} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, low: 2.3, high: 7.5, places: "260+", prices: "1600+", item: "Cappuccino", lang: "de" as const }} />
    <Composition id="MotionBusinessDe" component={reframe(MotionBusiness)} durationInFrames={businessSchedule("de").total} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, places: "260+", lang: "de" as const }} />
    {/* Map infographics, all in German (18 Nov 2026): the empty map, inner vs outer districts */}
    <Composition id="LeereKarte" component={reframe(LeereKarte)} durationInFrames={leereSchedule().total} fps={30} width={1080} height={1920} defaultProps={{ theme: "dark" as const }} />
    <Composition id="InnenAussen" component={reframe(InnenAussen)} durationInFrames={innenSchedule().total} fps={30} width={1080} height={1920} defaultProps={{ theme: "dark" as const }} />
    {/* December challenge launch, German first, no voice (30 Nov 2026): 40 of 121 Melange/cappuccino prices up to date */}
    <Composition id="MelangeChallenge" component={reframe(MelangeChallenge)} durationInFrames={MELANGE_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, total: 121, fresh: 40, target: 60, date: "30.11.2026" }} />
    {/* Würstelstand board, light, German first, no voice (5 Dec 2026). Latest price per stand, prices of the last 6 months.
        13 stands on the map (name contains Würstel/Wurst/Sausage/Hot Dog/Heisse, one duplicate removed), 7 in the 1st. */}
    <Composition id="Wuerstelstand" component={reframe(WuerstelBoard)} durationInFrames={WUERSTEL_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "light" as const, stands: 13, first: 7, others: ["3.", "6.", "7.", "15.", "16.", "19."], empty: 16, date: "5.12.2026",
        rows: [
          { kind: "brat" as const, name: "Bratwurst", sub: "mit Brot", en: "with bread", lo: 5.5, hi: 6.9, n: 6 },
          { kind: "kaese" as const, name: "Käsekrainer", sub: "mit Brot", en: "with bread", lo: 5.8, hi: 6.9, n: 5 },
          { kind: "curry" as const, name: "Currywurst", sub: "ohne Pommes", en: "no fries", lo: 5.8, hi: 8.0, n: 7 },
        ] }} />
    {/* Carousel "5 Wiener Preise, die überraschen" (5 Dec 2026), light, alcohol-free. Stills: --props='{"slide":N}' with N = 0..6 */}
    {(["ig", "tt"] as const).map((fmt) => (
      <Composition key={fmt} id={fmt === "ig" ? "Facts5Ig" : "Facts5Tt"} component={Facts5} durationInFrames={1} fps={30} width={1080} height={fmt === "ig" ? 1350 : 1920}
        defaultProps={{ theme: "light" as const, slide: 0, fmt, date: "5.12.2026", facts: [
          { key: "can" as const, label: "ENERGY DRINK · DOSE 250 ML", name: "Energy Drink", head: "Gleiche Dose.|Über ~2×~ so teuer.", en: "Same 250 ml can: 3,20 € in one place, 7,00 € in another.", lo: 3.2, hi: 7.0, n: 42 },
          { key: "schnitzel" as const, label: "SCHNITZEL MIT SALAT", name: "Schnitzel", head: "Ein Schnitzel.|Bis zu ~29 €~ Unterschied.", en: "Schnitzel with salad: from 10,90 € to 39,90 €.", lo: 10.9, hi: 39.9, n: 53 },
          { key: "burger" as const, label: "BURGER", name: "Burger", head: "Ein Burger.|~11 €~ Unterschied.", en: "One burger: from 9,90 € to 20,90 €.", lo: 9.9, hi: 20.9, n: 37 },
          { key: "matcha" as const, label: "MATCHA LATTE", name: "Matcha Latte", head: "Matcha Latte:|bis ~7,50 €~.", en: "The trendy one: from 4,70 € to 7,50 €.", lo: 4.7, hi: 7.5, n: 15 },
          { key: "croissant" as const, label: "CROISSANT", name: "Croissant", head: "Und dann:|das *Croissant*.", en: "Almost the same price everywhere: 2,50 € to 3,50 €.", lo: 2.5, hi: 3.5, n: 11, calm: true },
        ] }} />
    ))}
    {/* Carousel "Wiener Bestell-Lexikon" (5 Dec 2026), light. IG set with beer words, TikTok set alcohol-free.
        Prices: last 6 months, lowest/highest latest price per place. Stills: --props='{"slide":N}' */}
    <Composition id="LexikonIg" component={Lexikon} durationInFrames={1} fps={30} width={1080} height={1350}
      defaultProps={{ theme: "light" as const, slide: 0, fmt: "ig" as const, date: "5.12.2026", words: [
        { icon: "mug" as const, art: "das", word: "Krügerl", de: "Ein halber Liter Bier vom Fass.", en: "Half a litre of draft beer.", say: "„A Krügerl, bitte.“", lo: 4.3, hi: 7.4, n: 42 },
        { icon: "seidl" as const, art: "das", word: "Seidl", de: "0,3 l Bier vom Fass.", en: "0.3 l of draft beer.", say: "„A Seidl, bitte.“", lo: 3.9, hi: 5.9, n: 39 },
        { icon: "pfiff" as const, art: "der", word: "Pfiff", de: "0,2 l Bier. Der Kleinste.", en: "0.2 l of beer. The smallest one.", say: "„An Pfiff, bitte.“" },
        { icon: "spritzer" as const, art: "der", word: "G'spritzte", de: "Weißwein mit Soda, halb-halb.", en: "White wine with soda water, half and half.", say: "„An G'spritzten, bitte.“", lo: 2.7, hi: 6.4, n: 54 },
        { icon: "espresso" as const, art: "der", word: "kleine Schwarze", de: "Ein einfacher Espresso.", en: "A single espresso.", say: "„An kleinen Schwarzen.“", lo: 1.8, hi: 4.7, n: 44 },
        { icon: "verl" as const, art: "der", word: "Verlängerte", de: "Espresso, mit heißem Wasser verlängert.", en: "Espresso topped up with hot water.", say: "„An Verlängerten, bitte.“" },
        { icon: "kaese" as const, art: "die", word: "Eitrige", de: "Käsekrainer. „Mit an Buckl“ = mit dem Brotende.", en: "Cheese sausage, with the end of the bread.", say: "„A Eitrige mit an Buckl.“", note: "Wörtlich „die Eitrige“. Wegen des Käses.", lo: 5.8, hi: 6.9, n: 5, where: "AM WÜRSTELSTAND", unit: "Stände" },
      ] }} />
    <Composition id="LexikonTt" component={Lexikon} durationInFrames={1} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "light" as const, slide: 0, fmt: "tt" as const, date: "5.12.2026", words: [
        { icon: "espresso" as const, art: "der", word: "kleine Schwarze", de: "Ein einfacher Espresso.", en: "A single espresso.", say: "„An kleinen Schwarzen.“", lo: 1.8, hi: 4.7, n: 44 },
        { icon: "brauner" as const, art: "der", word: "kleine Braune", de: "Espresso mit Obers dazu.", en: "Espresso with a little jug of cream.", say: "„An kleinen Braunen.“" },
        { icon: "verl" as const, art: "der", word: "Verlängerte", de: "Espresso, mit heißem Wasser verlängert.", en: "Espresso topped up with hot water.", say: "„An Verlängerten, bitte.“" },
        { icon: "einsp" as const, art: "der", word: "Einspänner", de: "Mokka im Glas mit Schlagobers.", en: "Strong coffee in a glass, topped with whipped cream.", say: "„An Einspänner, bitte.“" },
        { icon: "haeferl" as const, art: "das", word: "Häferl", de: "Die große Tasse. Häferlkaffee: viel Milch.", en: "A mug. Häferlkaffee: coffee with lots of milk.", say: "„Im Häferl, bitte.“" },
        { icon: "kaese" as const, art: "die", word: "Eitrige", de: "Käsekrainer. „Mit an Buckl“ = mit dem Brotende.", en: "Cheese sausage, with the end of the bread.", say: "„A Eitrige mit an Buckl.“", note: "Wörtlich „die Eitrige“. Wegen des Käses.", lo: 5.8, hi: 6.9, n: 5, where: "AM WÜRSTELSTAND", unit: "Stände" },
        { icon: "heisse" as const, art: "die", word: "Heiße", de: "Burenwurst. Der Klassiker vom Stand.", en: "Burenwurst, the sausage-stand classic.", say: "„A Haaße mit Senf.“", note: "Auf Wienerisch: „a Haaße“." },
      ] }} />
    {/* "Was kostet ein Liter?" (5 Dec 2026), light, no voice. Highest/lowest latest price per place, last 6 months.
        Tap water: Stadt Wien, ca. 0,3 Cent per litre without sewage fee. Espresso volume assumed ~30 ml. */}
    <Composition id="ProLiter" component={reframe(ProLiter)} durationInFrames={LITER_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "light" as const, date: "5.12.2026", water: 0.003, canLo: 3.2, canHi: 7.0, canN: 31, canMl: 250, espLo: 1.8, espHi: 4.7, espN: 44, espMl: 30 }} />
    {/* Preis-Labor, Versuch 02 "Die ,90-Stadt" (5 Dec 2026), dark. Cents of every latest price per place+product in Vienna. */}
    <Composition id="Labor90" component={reframe(Labor90)} durationInFrames={LABOR90_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, date: "5.12.2026", total: 1656, c99: 3, c95: 3,
        labels: [",00", ",10", ",20", ",30", ",40", ",50", ",60", ",70", ",80", ",90", "Rest"],
        counts: [159, 64, 152, 78, 88, 376, 103, 52, 159, 412, 13] }} />
    {/* Preis-Labor, Versuch 03 "Der Seidl-Aufschlag" (5 Dec 2026), dark, Instagram/Facebook only (beer).
        Places with Seidl (draft_small) and Krügerl (draft_large) prices entered the same day. */}
    <Composition id="LaborSeidl" component={reframe(LaborSeidl)} durationInFrames={LABORSEIDL_FRAMES} fps={30} width={1080} height={1920}
      defaultProps={{ theme: "dark" as const, date: "5.12.2026", n: 106, pricier: 106, minPct: 3, maxPct: 54, over20: 101, exSeidl: 3.9, exKrug: 4.9, exN: 7 }} />
  </>
);
registerRoot(Root);
