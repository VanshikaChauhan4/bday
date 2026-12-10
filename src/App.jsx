
import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/* ========= EDIT HERE ========= */
const NAME = "Paras";
const DATE_TEXT = "11 . 12 . 2026";
const SONG_NAME = "Starboy";
const SONG_ARTIST = "The Weeknd";
const SONG_LINK = "https://www.youtube.com/results?search_query=Starboy+The+Weeknd";

const IMG = {
  duo: "/images/birthday-opening.webp",
  flower: "/images/flower-hair.webp",
  mirror: "/images/mirror-photo.webp",
  mountain: "/images/mountain-photo.webp",
  banner: "/images/birthday-template.webp",
  envelope: "/images/envelope.png",
  tulips: "/images/tulips.png",
  birthdayCat: "/images/birthday-cat.png",
};

const wishes = [
  "Happiest Birthday, Peekabooo!! 🤞🏻",
  "I hope you achieve every little and big thing you've ever wished for at 11:11. Hope all the goals you are working towards turn into reality. 🥹✨",
  "Always stay healthy, happy and surrounded by good people. Keep smiling, keep growing and keep shining just the way you do. 🧿✨",
  "Alsooo, a little thank you for being the coolest friend ever, especially during my tough times. Honestly, agar shayad uss time tum nahi hote, I don't know how I would've handled everything. You helped me so much, knowingly or unknowingly, and I'll always be grateful for that. Sometimes people make difficult days a little easier just by being there, and you were that person for me. 🫶🏻",
  "I genuinely wish this year brings you endless happiness, lots of success, exciting opportunities and countless reasons to smile. May life be extra kind to you and give you everything your heart wishes for. You deserve all the good things coming your wayyy! 💫",
  "Have the happiest year ahead, enjoy your day to the fullest, Paras!! 🦋💗",
];

const stickers = [
  "Thanks for always showing up.",
  "Keep chasing every goal.",
  "Your jokes make rough days lighter.",
  "Wishing you more wins this year.",
  "Stay genuine. Stay awesome.",
  "Always cheering for you, buddy.",
];

/* ============================== */

const ease = [0.22, 1, 0.36, 1];

/* ---------- doodles & illustrations ---------- */

const Balloons = ({ color = "currentColor", className = "" }) => (
  <svg className={className} viewBox="0 0 90 130" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round">
    <ellipse cx="30" cy="30" rx="16" ry="21" transform="rotate(-8 30 30)" />
    <ellipse cx="58" cy="38" rx="15" ry="20" transform="rotate(10 58 38)" />
    <ellipse cx="44" cy="22" rx="14" ry="19" />
    <path d="M44 41 L50 52 L44 54 M30 51 C34 80 46 90 48 128 M58 58 C56 85 50 100 48 128 M44 41 C42 70 46 100 48 128" />
    <path d="M26 20 C24 24 24 28 26 31 M52 30 C50 34 50 38 52 42" opacity=".6" />
  </svg>
);

const GiftDoodle = ({ color = "currentColor", className = "" }) => (
  <svg className={className} viewBox="0 0 110 100" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="26" y="52" width="46" height="36" rx="2" />
    <rect x="22" y="42" width="54" height="13" rx="2" />
    <path d="M49 42 V88 M49 42 C40 28 28 30 34 38 C38 42 49 42 49 42 C49 42 60 42 64 38 C70 30 58 28 49 42Z" />
    <path d="M84 22 L90 8 M92 30 L106 26 M80 12 L74 2 M96 16 L104 8 M12 30 L2 24 M14 44 L2 46 M20 20 L12 10" opacity=".75" />
    <circle cx="96" cy="46" r="2" />
    <circle cx="10" cy="62" r="2" />
    <circle cx="88" cy="66" r="1.6" />
  </svg>
);

const Heart = ({ className = "", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 40 36" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 33 C6 22 3 14 7 8 C11 3 18 4 20 10 C22 4 29 3 33 8 C37 14 34 22 20 33Z" />
  </svg>
);

const heartPath = "M0 5 C-8 -1 -6 -8 0 -4 C6 -8 8 -1 0 5Z";

function StrawberryBouquet() {
  return (
    <svg viewBox="0 0 130 160" className="art">
      <polygon points="14,52 66,28 118,52 108,78 24,78" fill="#f4cfd6" />
      <polygon points="22,62 108,62 76,148 56,148" fill="#fff" stroke="#e9dcdc" />
      {[[44, 78], [66, 74], [86, 78], [55, 96], [76, 96], [66, 116]].map(([x, y], i) => (
        <path key={i} d={heartPath} transform={`translate(${x} ${y}) scale(.9)`} fill="#d3283f" />
      ))}
      {[[30, 66, "#4c8f4a"], [100, 66, "#4c8f4a"], [48, 36, "#5da25a"], [88, 36, "#5da25a"]].map(([x, y, c], i) => (
        <ellipse key={i} cx={x} cy={y} rx="14" ry="6" fill={c} transform={`rotate(${i % 2 ? 30 : -30} ${x} ${y})`} />
      ))}
      {[[40, 52, 15], [66, 40, 17], [92, 52, 15], [54, 64, 13], [78, 64, 13]].map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill={i % 2 ? "#e9506a" : "#f06a80"} />
          <path d={`M${x - r * 0.5} ${y} C${x - r * 0.5} ${y - r * 0.6} ${x + r * 0.6} ${y - r * 0.6} ${x + r * 0.5} ${y} C${x + r * 0.4} ${y + r * 0.6} ${x - r * 0.3} ${y + r * 0.5} ${x - r * 0.2} ${y - r * 0.1}`} fill="none" stroke="#b92a46" strokeWidth="1.5" />
          <circle cx={x} cy={y} r={r * 0.22} fill="#b92a46" />
        </g>
      ))}
    </svg>
  );
}

function CakeSlice({ candle = false, lit = true }) {
  return (
    <svg viewBox="0 0 150 130" className="art">
      <ellipse cx="75" cy="112" rx="64" ry="8" fill="#00000030" />
      <path d="M14 56 Q14 48 22 48 H128 Q136 48 136 56 V100 Q136 108 128 108 H22 Q14 108 14 100Z" fill="#c5222f" />
      <rect x="14" y="66" width="122" height="9" fill="#fff6f0" />
      <rect x="14" y="86" width="122" height="9" fill="#fff6f0" />
      <path d="M14 56 Q14 44 26 44 H124 Q136 44 136 56 V60 H14Z" fill="#fff6f0" />
      <path d="M26 60 V70 Q26 74 30 74 Q34 74 34 70 V60 M58 60 V68 Q58 72 62 72 Q66 72 66 68 V60 M100 60 V72 Q100 76 104 76 Q108 76 108 72 V60" fill="#fff6f0" />
      <g transform="translate(75 30)">
        <path d="M-14 -4 Q0 -22 14 -4 Q10 18 0 22 Q-10 18 -14 -4Z" fill="#e3263b" />
        {[[-6, 2], [3, -2], [6, 8], [-3, 10], [0, 16]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx="1" ry="1.6" fill="#ffe7a8" />
        ))}
        <path d="M-9 -8 L0 -2 L9 -8 L4 -14 L-4 -14Z" fill="#4a9a52" />
      </g>
      {candle && (
        <g>
          <rect x="97" y="16" width="7" height="30" rx="2" fill="#f3e3a8" />
          <path d="M97 24 L104 21 M97 32 L104 29 M97 40 L104 37" stroke="#fff" strokeWidth="2" opacity=".7" />
          <AnimatePresence>
            {lit && (
              <motion.g
                key="flame"
                exit={{ opacity: 0, scale: 0.2 }}
                style={{ transformOrigin: "100px 12px" }}
                animate={{ scale: [1, 0.88, 1.08, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              >
                <ellipse cx="100.5" cy="8" rx="9" ry="13" fill="#ffb74d" opacity=".35" />
                <path d="M100.5 -4 C106 4 106 12 100.5 15 C95 12 95 4 100.5 -4Z" fill="#ffd36b" />
                <path d="M100.5 4 C103 8 103 11 100.5 13 C98 11 98 8 100.5 4Z" fill="#fff4cf" />
              </motion.g>
            )}
          </AnimatePresence>
        </g>
      )}
    </svg>
  );
}

function SunflowerBouquet() {
  return (
    <svg viewBox="0 0 170 240" className="art">
      <polygon points="22,96 80,118 52,186" fill="#ecd0a2" />
      <polygon points="148,96 90,118 118,186" fill="#e4c18d" />
      <polygon points="30,98 140,98 96,222 74,222" fill="#d6ac72" />
      <polygon points="85,98 96,222 74,222" fill="#c99a5e" opacity=".55" />
      {[[40, 84, -35], [128, 84, 35], [60, 64, -60], [112, 66, 60], [85, 46, 0]].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="9" ry="24" fill="#4d8a4a" transform={`rotate(${r} ${x} ${y})`} />
      ))}
      {[[46, 54], [122, 52], [34, 78], [136, 76], [64, 34], [106, 32], [54, 92], [118, 92], [26, 62], [144, 58]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="5.5" fill="#fff" />
          <circle cx={x} cy={y} r="1.6" fill="#f2c94c" />
        </g>
      ))}
      <circle cx="62" cy="50" r="7" fill="#c7d9f1" />
      <circle cx="62" cy="50" r="2" fill="#f2c94c" />
      <circle cx="112" cy="62" r="7" fill="#c7d9f1" />
      <circle cx="112" cy="62" r="2" fill="#f2c94c" />
      <g transform="translate(85 62)">
        {Array.from({ length: 18 }, (_, i) => (
          <ellipse key={i} cx="0" cy="-27" rx="7.5" ry="17" fill={i % 2 ? "#f6b400" : "#ffc61a"} transform={`rotate(${i * 20})`} />
        ))}
        <circle r="19" fill="#5a3818" />
        <circle r="19" fill="none" stroke="#3b2410" strokeWidth="3" />
        {Array.from({ length: 22 }, (_, i) => {
          const a = i * 2.4;
          const rr = 3 + i * 0.7;
          return <circle key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} r="1.2" fill="#8a5a2a" />;
        })}
      </g>
      <path d="M85 150 C70 138 52 146 60 158 C68 166 85 150 85 150 C85 150 102 166 110 158 C118 146 100 138 85 150Z" fill="#fff" stroke="#e5e5e5" />
      <path d="M85 150 L72 186 M85 150 L100 188" stroke="#f4f4f4" strokeWidth="6" strokeLinecap="round" />
      <circle cx="85" cy="150" r="5" fill="#f1f1f1" />
    </svg>
  );
}

const SealSvg = () => (
  <svg viewBox="0 0 80 80" className="seal-svg">
    <defs>
      <radialGradient id="gold" cx="35%" cy="30%">
        <stop offset="0" stopColor="#f6dc8a" />
        <stop offset=".6" stopColor="#d4a53a" />
        <stop offset="1" stopColor="#a5761b" />
      </radialGradient>
    </defs>
    <path
      d={Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2;
        const r = i % 2 ? 37 : 40;
        return `${i ? "L" : "M"}${40 + Math.cos(a) * r} ${40 + Math.sin(a) * r}`;
      }).join(" ") + "Z"}
      fill="url(#gold)"
    />
    <circle cx="40" cy="40" r="28" fill="none" stroke="#a5761b" strokeWidth="2" />
    <circle cx="40" cy="40" r="25" fill="none" stroke="#f6dc8a" strokeWidth="1" opacity=".8" />
    <text x="40" y="49" textAnchor="middle" fontFamily="Great Vibes, cursive" fontSize="30" fill="#8d6212">P</text>
  </svg>
);

/* ---------- pieces ---------- */

function Confetti() {
  const colors = ["#ffffff", "#ffd9a0", "#ff6b81", "#d4a53a", "#ffc4cf", "#8b1a2b"];
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 80 }, (_, i) => (
        <motion.i
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            background: colors[i % colors.length],
            width: 6 + (i % 4) * 2,
            height: 10 + (i % 3) * 4,
          }}
          initial={{ y: -30, rotate: 0, opacity: 1 }}
          animate={{
            y: "105vh",
            rotate: 540 + i * 9,
            x: ((i % 7) - 3) * 30,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: 2.4 + (i % 6) * 0.3,
            delay: (i % 14) * 0.05,
            ease: "easeIn",
          }}
        />
      ))}
    </div>
  );
}

function EnvelopeIntro({ onDone, onBurst, onStartMusic }) {
  const [phase, setPhase] = useState("closed");

  const open = () => {
    if (phase !== "closed") return;
    setPhase("opening");
    onStartMusic?.();
    onBurst();
    setTimeout(() => setPhase("gone"), 1700);
    setTimeout(onDone, 2300);
  };

  return (
    <motion.div
      className="intro"
      animate={phase === "gone" ? { y: "-100%", opacity: 0 } : { y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease }}
    >
      <Balloons className="doodle d-balloons" color="#3b3b3b" />
      <GiftDoodle className="doodle d-gift" color="#3b3b3b" />

      <motion.h1
        className="script intro-title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        A little surprise for you
      </motion.h1>

      <motion.div
        className="env"
        initial={{ opacity: 0, y: 30, rotate: 0 }}
        animate={{ opacity: 1, y: 0, rotate: -2 }}
        transition={{ delay: 0.4, duration: 0.9, ease }}
      >
        <div className="env-back" />
        <motion.div
          className="env-letter"
          animate={phase === "opening" ? { y: "-62%" } : { y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease }}
        >
          <span className="script">For {NAME}</span>
        </motion.div>

        <div className="env-front env-l" />
        <div className="env-front env-r" />
        <div className="env-front env-b" />

        <motion.div
          className="env-flap"
          style={{ transformOrigin: "50% 0%" }}
          animate={phase === "opening" ? { rotateX: 180, zIndex: 1 } : { rotateX: 0 }}
          transition={{ duration: 0.7, ease }}
        />

        <motion.button
          className="seal"
          onClick={open}
          aria-label="Open the envelope"
          animate={phase === "closed" ? { scale: [1, 1.08, 1] } : { scale: 0, opacity: 0 }}
          transition={phase === "closed" ? { duration: 1.8, repeat: Infinity } : { duration: 0.35 }}
        >
          <SealSvg />
        </motion.button>
      </motion.div>

      <p className="intro-hint">Click the seal to open</p>
    </motion.div>
  );
}

function Strip({ imgs, className = "", style }) {
  return (
    <div className={`strip ${className}`} style={style}>
      {imgs.map((s, i) => <img key={i} src={s} alt="" loading="lazy" />)}
    </div>
  );
}

function Polaroid({ src, className = "", style, clip = false }) {
  return (
    <div className={`polaroid ${className}`} style={style}>
      {clip && <span className="clip" />}
      <img src={src} alt="" loading="lazy" />
    </div>
  );
}

function ScallopFrame({ src }) {
  const bumps = Array.from({ length: 30 }, (_, i) => {
    const a = (i / 30) * Math.PI * 2;
    return <circle key={i} cx={100 + Math.cos(a) * 92} cy={100 + Math.sin(a) * 92} r="11" />;
  });

  return (
    <div className="scallop">
      <svg viewBox="0 0 200 200">
        <g fill="#d6344a">{bumps}</g>
        <circle cx="100" cy="100" r="90" fill="#d6344a" />
      </svg>
      <div className="scallop-photo">
        <img src={src} alt="" loading="lazy" />
      </div>
    </div>
  );
}

function Page({ onClose, children, className = "" }) {
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className={`page red ${className}`}
      initial={{ opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease }}
    >
      <button className="back" onClick={onClose}>← Back</button>
      {children}
    </motion.div>
  );
}

function LetterPage({ onClose }) {
  return (
    <Page onClose={onClose} className="letter-page">
      <div className="letter-layout">
        <motion.div
          className="paper"
          initial={{ y: 80, opacity: 0, rotate: 4 }}
          animate={{ y: 0, opacity: 1, rotate: -1.5 }}
          transition={{ duration: 0.9, ease }}
        >
          <p className="hand dear">Dear {NAME},</p>
          {wishes.map((w, i) => (
            <motion.p
              key={i}
              className="hand"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 + i * 0.35 }}
            >
              {w}
            </motion.p>
          ))}
          <p className="hand sign">-vanshika</p>
        </motion.div>

        <Strip className="strip-letter" imgs={[IMG.mountain, IMG.banner, IMG.mirror, IMG.flower]} />
      </div>

      <Heart className="doodle l-heart" color="#fff" />
      <Balloons className="doodle l-balloons" color="#fff" />
    </Page>
  );
}

function FlowerPage({ onClose }) {
  const [pageIndex, setPageIndex] = useState(0);

  const pages = [
  {
    label: "01 / A little birthday book",
    title: "21",
    subtitle: "Happy Birthday once again!",
    body: " Hope this one brings you good health, exciting opportunities, plenty of laughs, and lots of reasons to be proud of yourself.",
    image: IMG.mirror,
    imageAlt: "A favourite photo",
    caption: "YA💀",
    layout: "book",
  },
    {
      label: "02 / A note of thanks",
      title: "A small thank-you",
      body: "It’s funny how we’ve known each other for just a few months, yet somehow managed to make SO MANY GOOD memories together. Maybe some people don't need years to become special; sometimes a little time and a few beautiful moments are enough. 🫶🏻I'm genuinely glad our paths crossed.✨.",
      second: "Keep being the thoughtful, funny, and CHARMING person you are.",
      image: IMG.mountain,
      imageAlt: "A memory from the year",
      caption: "Good memories, good company.",
      layout: "note",
    },
    {
      label: "03 / Little moments",
      title: "The memory reel",
      body: "Mere paas tumhari jitni bhi photos hain wo sb funny wali hai isliye aur abhi jo last wali photo hai na, woh meri  favourite hai! Isliye obviously, I'm putting this one. Hehe",
      layout: "film",
    },
    {
      label: "04 / One more thing",
      title: "Wishing you the best",
      body: "And hopefully, jo bhi tum dil se pray karte ho na, woh sab tumhe bahut jald mil jaaye. Tumhari har chhoti-badi wish poori ho. Hamesha khush raho, khoob saari memories banao aur apne har dream ko achieve karo. ✨Stay happy, stay blessed and keep smiling always ",
      image: IMG.flower,
      imageAlt: "A cheerful portrait",
      caption: "Keep being you!",
      layout: "final",
    },
  ];

  const current = pages[pageIndex];
  const go = (next) => setPageIndex((p) => Math.max(0, Math.min(pages.length - 1, p + next)));

  return (
    <Page onClose={onClose} className="friend-book-page">
      <div className="friend-book">
        <header className="friend-book-header">
          <span className="hand">A birthday scrapbook</span>
          <span className="hand">{current.label}</span>
        </header>

        <AnimatePresence mode="wait">
          <motion.article
            key={pageIndex}
            className={`friend-spread spread-${current.layout}`}
            initial={{ opacity: 0, x: 55, rotateY: -7 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            exit={{ opacity: 0, x: -45, rotateY: 6 }}
            transition={{ duration: 0.48, ease }}
          >
            {current.layout === "book" && (
              <>
                <div className="spread-left">
                  <span className="book-number hand">21</span>
                  <span className="cupcake" aria-hidden="true">🧁</span>
                  <h2 className="hand">{current.subtitle}</h2>
                  <p className="hand">{current.body}</p>
                  <span className="tiny-star">✦</span>
                </div>

                <div className="spread-right">
                  <div className="photo-tape">★ A FRIEND WORTH CELEBRATING ★</div>
                  <figure className="friend-photo polaroid-photo">
                    <img src={current.image} alt={current.imageAlt} />
                    <figcaption className="hand">{current.caption}</figcaption>
                  </figure>
                  <span className="page-doodle">✦ ✧</span>
                </div>
              </>
            )}

            {current.layout === "note" && (
              <>
                <div className="note-photo-wrap">
                  <div className="paper-tape">♡</div>
                  <figure className="friend-photo taped-photo">
                    <img src={current.image} alt={current.imageAlt} />
                    <figcaption className="hand">{current.caption}</figcaption>
                  </figure>
                </div>

                <div className="note-copy">
                  <h2 className="hand">{current.title}</h2>
                  <p className="hand">{current.body}</p>
                  <p className="hand">{current.second}</p>
                  <span className="hand note-sign">— Your friend</span>
                </div>
              </>
            )}

            {current.layout === "film" && (
              <div className="film-page-content">
                <h2 className="script">{current.title}</h2>
                <p className="hand">{current.body}</p>
                <div className="film-strip" aria-label="Photo memories">
                  {[IMG.mirror, IMG.mountain, IMG.flower, "/images/peekaboo-portrait.png"].map((src, i) => (
                    <figure key={src} className="film-frame">
                      <img src={src} alt={`Memory ${i + 1}`} />
                    </figure>
                  ))}
                </div>
                <span className="film-caption hand">A few snapshots for the memory bank ✦</span>
              </div>
            )}

            {current.layout === "final" && (
              <>
                <div className="final-copy">
                  <span className="stamp-mark">✦ ✧ ✦</span>
                  <h2 className="hand">{current.title}</h2>
                  <p className="hand">{current.body}</p>
                  <span className="hand final-sign">Thanks for being a great friend!</span>
                </div>

                <figure className="friend-photo final-photo">
                  <img src={current.image} alt={current.imageAlt} />
                  <figcaption className="hand">{current.caption}</figcaption>
                </figure>

                <span className="final-sticker">GOOD VIBES<br />ONLY</span>
              </>
            )}
          </motion.article>
        </AnimatePresence>

        <footer className="friend-book-controls">
          <button className="book-nav" onClick={() => go(-1)} disabled={pageIndex === 0}>
            ← Previous
          </button>

          <div className="book-dots">
            {pages.map((p, i) => (
              <button
                key={p.label}
                className={i === pageIndex ? "active" : ""}
                onClick={() => setPageIndex(i)}
                aria-label={`Go to page ${i + 1}`}
              />
            ))}
          </div>

          {pageIndex < pages.length - 1 ? (
            <button className="book-nav next" onClick={() => go(1)}>
              Next page →
            </button>
          ) : (
            <button className="book-nav next" onClick={onClose}>
              Close scrapbook ✕
            </button>
          )}
        </footer>
      </div>
    </Page>
  );
}

function CakePage({ onClose, onWish }) {
  const [lit, setLit] = useState(true);

  return (
    <Page onClose={onClose}>
      <div className="cake-layout">
        <h2 className="script page-title">Make a wish</h2>

        <motion.div
          className="big-art cake-art"
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", damping: 12 }}
        >
          <CakeSlice candle lit={lit} />
        </motion.div>

        <p className="page-sub">
          {lit
            ? "Close your eyes, think of a wish, then blow out the candle."
            : "Wish sent. Hope it comes true this year!"}
        </p>

        <button
          className="chip-btn"
          disabled={!lit}
          onClick={() => {
            setLit(false);
            onWish();
          }}
        >
          {lit ? "Blow the candle" : "Wish sent ♥"}
        </button>
      </div>
    </Page>
  );
}

/* ---------- main ---------- */

export default function App() {
  const [intro, setIntro] = useState(true);
  const [open, setOpen] = useState(null);
  const [confetti, setConfetti] = useState(false);
  const [playing, setPlaying] = useState(false);

  const audio = useRef(null);
  const songRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = intro ? "hidden" : "";
  }, [intro]);

  const burst = () => {
    setConfetti(true);
    setTimeout(() => setConfetti(false), 3800);
  };

  const playSong = () => {
    const a = audio.current;
    if (!a) return;

    if (playing) {
      a.pause();
      setPlaying(false);
      return;
    }

    a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };

  const goSong = () => songRef.current?.scrollIntoView({ behavior: "smooth" });

  const reveal = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.9, ease },
  };

  return (
    <div className="site">
      <audio ref={audio} loop preload="auto" src="/audio/starboy.mp3" />

      {intro && (
        <EnvelopeIntro
          onDone={() => setIntro(false)}
          onBurst={burst}
          onStartMusic={playSong}
        />
      )}

      {!intro && (
        <button
          className="music-fab"
          onClick={playSong}
          aria-label={playing ? "Pause background music" : "Play background music"}
        >
          <span className={`music-fab-disc ${playing ? "is-playing" : ""}`}>♫</span>
          <span>{playing ? "Pause song" : "Play song"}</span>
        </button>
      )}

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: `url(${IMG.duo})` }} />
        <div className="hero-tint" />

        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 30 }}
          animate={!intro ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3, ease }}
        >
        </motion.div>

        <Balloons className="doodle h-balloons" color="#fff" />

        <button
          className="scroll-cue"
          onClick={() => document.getElementById("gifts")?.scrollIntoView({ behavior: "smooth" })}
        >
          Scroll<span />
        </button>
      </section>

      {/* THESE ARE FOR YOU */}
      <section className="red gifts" id="gifts">
        <motion.h2 className="script page-title" {...reveal}>
          These are for you
        </motion.h2>

        <div className="gift-row">
          {[
            {
              id: "letter",
              label: "Message",
              node: (
                <img
                  src={IMG.envelope}
                  alt="Envelope"
                  className="art"
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              ),
            },
            {
              id: "flower",
              label: "Flower",
              node: (
                <img
                  src={IMG.tulips}
                  alt="Tulips bouquet"
                  className="art"
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              ),
            },
            {
              id: "cake",
              label: "Cake",
              node: (
                <img
                  src={IMG.birthdayCat}
                  alt="Birthday cat"
                  className="art"
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              ),
            },
          ].map((g, i) => (
            <motion.button
              key={g.id}
              className="gift-item"
              onClick={() => setOpen(g.id)}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.8, ease }}
              whileHover={{ y: -10, rotate: i % 2 ? 3 : -3, scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="gift-art">{g.node}</span>
              <span className="script gift-label">
                {g.id === "flower" ? "Scrapbook" : g.label}
              </span>
            </motion.button>
          ))}
        </div>

        <p className="tap-hint">Tap to open</p>
      </section>

      {/* SCRAPBOOK */}
      <section className="red scrap-section">
        <motion.p className="script scrap-title" {...reveal}>
          Some good memories
        </motion.p>

        <motion.div className="scrap" {...reveal}>
          <div className="cloth c1" />
          <div className="cloth c2" />

          <Polaroid src={IMG.mirror} clip className="p1" />
          <Polaroid src={IMG.mountain} className="p2" />

          <div className="round-wrap">
            <ScallopFrame src={IMG.flower} />
          </div>


              <img src={IMG.song} alt="" />
            

          <button className="disc" onClick={goSong} aria-label="Listen to music">
            <svg viewBox="0 0 120 120">
              <defs>
                <path id="circ" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
              </defs>
              <circle cx="60" cy="60" r="58" fill="#111" />
              <circle cx="60" cy="60" r="48" fill="none" stroke="#2a2a2a" />
              <circle cx="60" cy="60" r="24" fill="#d6203a" />
              <circle cx="60" cy="60" r="3" fill="#111" />
              <text fill="#fff" fontSize="9" letterSpacing="1.2" fontFamily="DM Sans, sans-serif">
                <textPath href="#circ">LISTEN TO MUSIC - CLICK ME - </textPath>
              </text>
            </svg>
          </button>

          <Heart className="doodle sc-heart" color="#fff" />
        </motion.div>
      </section>

      {/* SONG */}
      <section className="red song" ref={songRef}>
        <motion.p className="script song-title" {...reveal}>
          STARBOIII💫
        </motion.p>

        <motion.div className="song-stage" {...reveal}>
          <div className={`vinyl ${playing ? "spin" : ""}`}>
            <svg viewBox="0 0 400 400">
              <circle cx="200" cy="200" r="198" fill="#0d0d0d" />
              {[170, 150, 130, 110].map((r) => (
                <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="#262626" strokeWidth="1.4" />
              ))}
              <path d="M200 200 L330 70 A185 185 0 0 1 380 160Z" fill="#8d8d8d" opacity=".55" />
              <path d="M200 200 L70 330 A185 185 0 0 1 20 240Z" fill="#8d8d8d" opacity=".55" />
              <circle cx="200" cy="200" r="64" fill="#d6203a" />
              <circle cx="200" cy="200" r="46" fill="none" stroke="#b1172e" strokeWidth="2" />
              <circle cx="200" cy="200" r="6" fill="#111" />
            </svg>
          </div>

          <button className="yt" onClick={playSong}>
            <span className="yt-top">
              <b>{SONG_ARTIST} - {SONG_NAME}</b>
            </span>
            <span className="yt-body">
              <motion.span className="yt-play" whileHover={{ scale: 1.1 }}>
                {playing ? "❚❚" : "▶"}
              </motion.span>
              <small>{playing ? "Playing - tap to pause" : "Tap to play"}</small>
            </span>
          </button>

          <div className="notes">
            <span>♫</span>
            <span>♪</span>
          </div>
        </motion.div>
      </section>

      {/* CLOSING */}
      <section className="hero closing">
        <div className="hero-bg" style={{ backgroundImage: `url(${IMG.duo})` }} />
        <div className="hero-tint" />

        <motion.div className="hero-copy" {...reveal}>
          <p className="date">{DATE_TEXT}</p>
          <h1 className="script">Keep being you.</h1>
          <p className="hero-sub">
             Wishing you a great year ahead!
          </p>
        </motion.div>

        <Balloons className="doodle h-balloons" color="#fff" />
      </section>

      <AnimatePresence>
        {open === "letter" && (
          <LetterPage key="l" onClose={() => setOpen(null)} />
        )}

        {open === "flower" && (
          <FlowerPage key="f" onClose={() => setOpen(null)} />
        )}

        {open === "cake" && (
          <CakePage key="c" onClose={() => setOpen(null)} onWish={burst} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {confetti && <Confetti />}
      </AnimatePresence>
    </div>
  );
}
