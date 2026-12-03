"use client";

import { useEffect, useMemo, useState } from "react";

type Language = "fa" | "en";
type Tile = { id: number; symbol: string };

const symbols = ["🌙", "🪐", "🌟", "☄️", "🌈", "💎", "🧩", "🦋"];

function makeDeck(): Tile[] {
  return [...symbols, ...symbols]
    .map((symbol, index) => ({ id: index, symbol, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ id, symbol }) => ({ id, symbol }));
}

export default function GameLab({ lang }: { lang: Language }) {
  const en = lang === "en";
  const [deck, setDeck] = useState<Tile[]>(makeDeck);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const complete = matched.length === 16;

  useEffect(() => {
    if (!started || complete) return;
    const timer = window.setInterval(() => setSeconds(value => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [started, complete]);

  useEffect(() => {
    if (flipped.length !== 2) return;
    const [first, second] = flipped;
    const isMatch = deck[first]?.symbol === deck[second]?.symbol;
    const timer = window.setTimeout(() => {
      if (isMatch) setMatched(value => [...value, first, second]);
      setFlipped([]);
    }, 650);
    return () => window.clearTimeout(timer);
  }, [flipped, deck]);

  useEffect(() => {
    if (complete) setStarted(false);
  }, [complete]);

  const start = () => {
    setDeck(makeDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setSeconds(0);
    setStarted(true);
  };

  const choose = (index: number) => {
    if (!started || flipped.length === 2 || flipped.includes(index) || matched.includes(index)) return;
    setFlipped(value => [...value, index]);
    if (flipped.length === 1) setMoves(value => value + 1);
  };

  const timeLabel = useMemo(() => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, "0");
    const secs = (seconds % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  }, [seconds]);

  return (
    <section id="game-lab" className="section hirex-game-lab">
      <div className="sectionhead">
        <div>
          <p className="eyebrow"><i /> {en ? "HIREX ORIGINALS" : "بازی اختصاصی HIREX"}</p>
          <h2>{en ? "Game Lab · Orbit Memory" : "آزمایشگاه بازی · حافظهٔ مداری"}</h2>
        </div>
        <p>{en
          ? "A quick original puzzle: reveal the cosmic pairs, remember their places and clear the board."
          : "یک بازی معمایی اختصاصی: جفت سیاره‌ها و نمادهای فضایی را پیدا کن و صفحه را کامل کن."}</p>
      </div>
      <div className="orbit-game">
        <div className="orbit-game-top">
          <div>
            <span className="orbit-kicker">{en ? "ORIGINAL MINI GAME" : "مینی‌گیم اختصاصی"}</span>
            <h3>{en ? "Orbit Memory" : "حافظهٔ مداری"}</h3>
            <p>{en ? "Match all 8 pairs in as few moves as possible." : "هر ۸ جفت را با کمترین حرکت پیدا کن."}</p>
          </div>
          <div className="orbit-stats">
            <span><small>{en ? "MOVES" : "حرکت"}</small><b>{moves}</b></span>
            <span><small>{en ? "TIME" : "زمان"}</small><b>{timeLabel}</b></span>
            <span><small>{en ? "PAIRS" : "جفت‌ها"}</small><b>{matched.length / 2}/8</b></span>
          </div>
        </div>
        <div className="orbit-board" aria-label={en ? "Memory puzzle board" : "صفحهٔ بازی حافظه"}>
          {deck.map((tile, index) => {
            const visible = flipped.includes(index) || matched.includes(index);
            return (
              <button
                key={tile.id}
                type="button"
                className={`orbit-tile ${visible ? "is-open" : ""} ${matched.includes(index) ? "is-matched" : ""}`}
                onClick={() => choose(index)}
                disabled={!started || flipped.length === 2 || matched.includes(index)}
                aria-label={visible ? tile.symbol : (en ? `Hidden tile ${index + 1}` : `خانهٔ پنهان ${index + 1}`)}
              >
                <span>{visible ? tile.symbol : "✦"}</span>
              </button>
            );
          })}
        </div>
        <div className="orbit-game-bottom">
          <p role="status">{complete
            ? (en ? `Brilliant! You cleared the board in ${moves} moves and ${timeLabel}.` : `آفرین! صفحه را در ${moves} حرکت و ${timeLabel} کامل کردی.`)
            : started
              ? (en ? "Choose two tiles to reveal a pair." : "دو خانه را انتخاب کن تا نمادهایشان آشکار شود.")
              : (en ? "Press Start Game when you're ready." : "برای شروع، دکمهٔ شروع بازی را بزن.")}</p>
          <button type="button" className="orbit-start" onClick={start}>{complete || started ? (en ? "PLAY AGAIN ↻" : "بازی دوباره ↻") : (en ? "START GAME ▶" : "شروع بازی ▶")}</button>
        </div>
      </div>
      <style>{`
        .hirex-game-lab{scroll-margin-top:90px}
        .orbit-game{position:relative;overflow:hidden;border:1px solid #a58aff42;border-radius:26px;padding:clamp(18px,3vw,30px);background:radial-gradient(ellipse at 82% 0%,#7352b83b,transparent 42%),linear-gradient(145deg,#17152b,#090b17 72%);box-shadow:0 24px 70px #0005}
        .orbit-game-top{display:flex;align-items:flex-start;justify-content:space-between;gap:22px;flex-wrap:wrap}
        .orbit-kicker{font-size:10px;font-weight:900;letter-spacing:2px;color:#bba8ff}
        .orbit-game-top h3{margin:8px 0 5px;font-size:clamp(24px,4vw,36px);color:#fff}
        .orbit-game-top p,.orbit-game-bottom p{margin:0;color:#b9b5ca;font-size:13px;line-height:1.8}
        .orbit-stats{display:flex;gap:9px}
        .orbit-stats span{min-width:78px;padding:10px 13px;border:1px solid #ffffff20;border-radius:13px;background:#ffffff09;text-align:center}
        .orbit-stats small{display:block;color:#a8a2ba;font-size:9px;font-weight:800;letter-spacing:1px}
        .orbit-stats b{display:block;margin-top:4px;color:#fff;font-size:19px;font-variant-numeric:tabular-nums}
        .orbit-board{width:min(100%,520px);margin:25px auto;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
        .orbit-tile{aspect-ratio:1;border:1px solid #a58aff55;border-radius:15px;background:linear-gradient(145deg,#30264f,#151528);color:#c4b5fd;cursor:pointer;transition:transform .18s,border-color .18s,background .18s;box-shadow:inset 0 1px #ffffff18,0 8px 18px #0003}
        .orbit-tile:hover:not(:disabled){transform:translateY(-3px);border-color:#d5c7ff}
        .orbit-tile span{font-size:clamp(22px,5vw,42px)}
        .orbit-tile.is-open{background:linear-gradient(145deg,#46366d,#26213d);border-color:#c1a8ff;color:#fff}
        .orbit-tile.is-matched{background:linear-gradient(145deg,#174a48,#102b32);border-color:#62d7bd;box-shadow:0 0 20px #4bd4b333}
        .orbit-tile:disabled{cursor:default}
        .orbit-game-bottom{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
        .orbit-start{border:0;border-radius:12px;padding:13px 20px;background:linear-gradient(110deg,#a78bfa,#6d4bd0);color:#fff;font-weight:900;letter-spacing:.5px;cursor:pointer}
        .orbit-start:hover{filter:brightness(1.12)}
        @media(max-width:560px){.orbit-board{gap:7px}.orbit-tile{border-radius:10px}.orbit-stats span{min-width:65px;padding:8px}.orbit-game-bottom{align-items:stretch}.orbit-start{width:100%}}
      `}</style>
    </section>
  );
}
