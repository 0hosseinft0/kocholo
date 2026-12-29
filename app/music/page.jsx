"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import coverImg from "../../public/assets/u.jpg";

const TOTAL_ALERTS = 45;
const ALERT_TEXT = "SAFE ZONE";

/* ------------------------------------------------------
   LYRICS WITH TIMESTAMPS (seconds)
------------------------------------------------------ */
const LYRICS = [
  { time: 0, text: "..." },
  { time: 20.3, text: "خونه ی من اونجاست که بوی تو باشه" },
  { time: 26, text: "پنجره هاش هربار به روی تو باشه" },
  { time: 31.8, text: "میبافم رویایی که موی تو باشه" },
  { time: 37.2, text: "میدونم که بهش میرسم" },
  { time: 42, text: "دل به جاده میزنم گر سوی تو باشه" },
  { time: 47.8, text: "بره اون شهر شلوغ که هیاهوی تو باشه" },
  { time: 53.8, text: "من فقط تنم تا آرزوی تو باشه" },
  { time: 58.8, text: "میدونم که بهش میرسم" },

  { time: 64, text: "با اینکه خیلی وقته دورم از خونه" },
  { time: 66.5, text: "ولی هنوزم حسم بهت همونه" },
  { time: 69.5, text: "بهونه توهم پشت بهونه" },
  { time: 72.5, text: "میگه که ایندفه نشه دیگه تمومه" },
  { time: 74.8, text: "دست خودمه اخه مگه دیوونه" },
  { time: 77, text: "شاید یهو شد اصن کی چی میدونه :)" },
  { time: 80, text: "یه روز از این روزا پیشتم" },
  { time: 86.7, text: "دلم لک زده یبار دیگه ببینمت" },
  { time: 89.5, text: "هرچقدر تو بگی کمه" },
  { time: 92.8, text: "با هر رنگی کشیدمت" },
  { time: 94, text: "سرتوه کوری دیگه سفید اگه نمیزنه" },
  { time: 98, text: "اینا میخوان ازم بگیرمت من که نمیدمت" },
  { time: 104, text: "تهرون" },
  { time: 106.8, text: "تهرون میبینمت ♡" },

  { time: 110, text: "خونه ی من اونجاست که بوی تو باشه" },
  { time: 115, text: "پنجره هاش هربار به روی تو باشه" },
  { time: 120, text: "میبافم رویایی که موی تو باشه" },
  { time: 126, text: "میدونم که بهش میرسم" },
  { time: 131, text: "دل به جاده میزنم گر سوی تو باشه" },
  { time: 136, text: "بره اون شهر شلوغ که هیاهوی تو باشه" },
  { time: 142, text: "من فقط تنم تا آرزوی تو باشه" },
  { time: 147, text: "میدونم که بهتتتت میرسممممم <3:)))" },

  { time: 154, text: "..." },
];

export default function MusicPage() {
  const router = useRouter();
  const [dismissed, setDismissed] = useState(() => new Set());
  const [stage, setStage] = useState("alerts");
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [needsTap, setNeedsTap] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);
  const [finished, setFinished] = useState(false);

  const coverSrc = typeof coverImg === "string" ? coverImg : coverImg.src;
  const clickedCount = dismissed.size;

  /* ---------- dismiss one specific box ---------- */
  const dismissBox = (id) => {
    setDismissed((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  /* ---------- move to player once all boxes are dismissed ---------- */
  useEffect(() => {
    if (clickedCount >= TOTAL_ALERTS) {
      const t = setTimeout(() => setStage("player"), 350);
      return () => clearTimeout(t);
    }
  }, [clickedCount]);

  /* ---------- try autoplay when player mounts ---------- */
  useEffect(() => {
    if (stage !== "player") return;
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.8;
    const tryPlay = async () => {
      try {
        await audio.play();
        setPlaying(true);
        setNeedsTap(false);
      } catch {
        setPlaying(false);
        setNeedsTap(true);
      }
    };
    tryPlay();
  }, [stage]);

  /* ---------- SYNC LYRICS TO AUDIO TIME ---------- */
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateLine = () => {
      const t = audio.currentTime;
      let idx = 0;
      for (let i = 0; i < LYRICS.length; i++) {
        if (t >= LYRICS[i].time) idx = i;
        else break;
      }
      setLineIndex(idx);
    };

    let rafId;
    const loop = () => {
      if (!audio.paused) updateLine();
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    audio.addEventListener("seeked", updateLine);
    return () => {
      cancelAnimationFrame(rafId);
      audio.removeEventListener("seeked", updateLine);
    };
  }, []);

  /* ---------- handle song end ---------- */
  const handleEnded = () => {
    setPlaying(false);
    setFinished(true);
  };

  const handleReplay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    setLineIndex(0);
    setFinished(false);
    try {
      await audio.play();
      setPlaying(true);
      setNeedsTap(false);
    } catch {
      setNeedsTap(true);
    }
  };

  const handleContinue = () => {
    router.push("/book");
  };

  const handleTapToPlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
      setPlaying(true);
      setNeedsTap(false);
    } catch {
      /* ignore */
    }
  };

  return (
    <main
      dir="rtl"
      className="relative min-h-screen w-full overflow-hidden bg-[#0b2a2e] font-sans text-[#e6f6f8]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#0f7e88_0%,#0a4a52_55%,#06252a_100%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(#68c0ca_0.6px,transparent_0.6px)] [background-size:5px_5px]" />

      <AnimatePresence mode="wait">
        {stage === "alerts" ? (
          <motion.section
            key="alerts"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 min-h-screen w-full"
          >
            <div className="fixed inset-0 z-10">
              {Array.from({ length: TOTAL_ALERTS }).map((_, i) => {
                if (dismissed.has(i)) return null;

                const seed = (i * 9301 + 49297) % 233280;
                const rnd = seed / 233280;
                const seed2 = (i * 49297 + 9301) % 233280;
                const rnd2 = seed2 / 233280;

                const left = 2 + rnd * 82;
                const top = 2 + rnd2 * 80;
                const rotate = (rnd - 0.5) * 16;
                const z = i;

                return (
                  <motion.button
                    key={i}
                    type="button"
                    onClick={() => dismissBox(i)}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0, rotate }}
                    transition={{ type: "spring", damping: 18, stiffness: 220 }}
                    style={{
                      left: `${left}%`,
                      top: `${top}%`,
                      rotate: `${rotate}deg`,
                      zIndex: z,
                    }}
                    className="absolute max-w-[220px] cursor-pointer select-none rounded-xl border border-[#68c0ca]/40 bg-[#06252a]/80 px-3 py-2.5 text-right shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-md transition hover:border-[#68c0ca] hover:bg-[#0a3a42]/90"
                  >
                    <div className="mb-1 flex items-center justify-between gap-3">
                      <span className="text-[9px] tracking-widest text-[#68c0ca]/80">
                        تو {i + 1}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#68c0ca]/70" />
                    </div>
                    <p className="font-serif text-[11px] leading-5 text-[#d9f1f5] sm:text-xs">
                      {ALERT_TEXT}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            <div className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 text-center">
              <p className="text-[10px] tracking-[0.3em] text-[#68c0ca]/70">
                {clickedCount} / {TOTAL_ALERTS}
              </p>
              <div className="mx-auto mt-2 h-px w-32 bg-[#68c0ca]/20">
                <div
                  className="h-full bg-[#68c0ca] transition-all duration-300"
                  style={{ width: `${(clickedCount / TOTAL_ALERTS) * 100}%` }}
                />
              </div>
            </div>
          </motion.section>
        ) : (
          <motion.section
            key="player"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative z-10 flex min-h-screen w-full items-center justify-center p-6"
          >
            <div className="flex w-full max-w-5xl flex-col items-center gap-8 sm:flex-row-reverse sm:justify-between sm:gap-12">
              {/* RIGHT: spinning circular cover */}
              <div className="relative flex shrink-0 items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 14,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="relative h-[220px] w-[220px] rounded-full sm:h-[300px] sm:w-[300px] xl:h-[360px] xl:w-[360px]"
                >
                  <img
                    src={coverSrc}
                    alt="cover"
                    className="h-full w-full rounded-full object-cover shadow-[0_0_40px_rgba(104,192,202,0.35)]"
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-full border-4 border-[#68c0ca]/25" />
                  <div className="pointer-events-none absolute inset-[14px] rounded-full border border-[#68c0ca]/20" />
                  <div className="pointer-events-none absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0b2a2e] ring-2 ring-[#68c0ca]/40" />
                </motion.div>
                <div className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-[#68c0ca] opacity-20 blur-[60px]" />
              </div>

              {/* LEFT: song text + single lyric line */}
              <div className="flex min-w-0 flex-1 flex-col items-center text-center sm:items-start sm:text-right">
                <p className="mb-3 text-[10px] uppercase tracking-[0.4em] text-[#68c0ca]/70">
                  کوروش-آرتا
                </p>
                <h1 className="font-serif text-2xl leading-tight text-[#e6f6f8] sm:text-4xl xl:text-5xl">
                  خونه من
                </h1>
                <div className="my-5 h-px w-14 bg-[#68c0ca]" />

                {/* single lyric line, animated */}
                <div className="flex h-[110px] w-full items-center justify-center sm:h-[120px] sm:justify-start">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={lineIndex}
                      initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -14, filter: "blur(4px)" }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                      className="max-w-md font-serif text-sm leading-8 text-[#e6f6f8] sm:text-base sm:leading-9"
                    >
                      {LYRICS[lineIndex]?.text}
                    </motion.p>
                  </AnimatePresence>
                </div>

                {/* playing indicator */}
                <div className="mt-6 flex items-center gap-2 text-[#68c0ca]/80">
                  <div className="flex items-end gap-[3px]">
                    {Array.from({ length: 31 }).map((_, i) => (
                      <motion.span
                        key={i}
                        animate={
                          playing ? { height: [6, 14, 6] } : { height: 6 }
                        }
                        transition={{
                          duration: 0.8,
                          repeat: playing ? Infinity : 0,
                          delay: i * 0.12,
                          ease: "easeInOut",
                        }}
                        className="w-[3px] rounded-full bg-[#68c0ca]"
                        style={{ height: 6 }}
                      />
                    ))}
                  </div>
                </div>

                {needsTap && !finished && (
                  <motion.button
                    type="button"
                    onClick={handleTapToPlay}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-4 rounded-full border border-[#68c0ca]/60 bg-[#0a3a42]/70 px-5 py-2 text-xs text-[#d9f1f5] backdrop-blur-md transition hover:bg-[#0f7e88]/60"
                  >
                    ▶ پخش موسیقی
                  </motion.button>
                )}
              </div>
            </div>

            {/* end-of-song dialog */}
            <AnimatePresence>
              {finished && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
                >
                  <motion.div
                    initial={{ scale: 0.85, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.85, opacity: 0, y: 20 }}
                    transition={{ type: "spring", damping: 22, stiffness: 220 }}
                    className="w-full max-w-sm rounded-2xl border border-[#68c0ca]/40 bg-[#06252a]/95 p-6 text-center shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl"
                  >
                    <div className="mb-4 text-3xl text-[#68c0ca]">♪</div>
                    <h2 className="mb-2 font-serif text-lg text-[#e6f6f8]">
                      آهنگ تموم شد
                    </h2>
                    <p className="mb-6 font-serif text-xs leading-6 text-[#a8dde4]">
                      دوباره گوش بدی یا بری سراغ کتاب؟
                    </p>

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={handleReplay}
                        className="flex-1 rounded-full border border-[#68c0ca]/60 bg-[#0a3a42]/70 px-4 py-2.5 text-xs text-[#d9f1f5] transition hover:bg-[#0f7e88]/60"
                      >
                        دوباره پخش شه
                      </button>
                      <button
                        type="button"
                        onClick={handleContinue}
                        className="flex-1 rounded-full bg-[#68c0ca] px-4 py-2.5 text-xs font-bold text-[#06252a] transition hover:bg-[#8fd3dc]"
                      >
                        ادامه
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>
        )}
      </AnimatePresence>

      <audio
        ref={audioRef}
        src="/assets/khooneyeman.mp3"
        preload="auto"
        onEnded={handleEnded}
        style={{ display: "none" }}
      />
    </main>
  );
}
