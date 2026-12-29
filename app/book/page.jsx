"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import Lenis from "lenis";
import firstConversationsImg from "../../public/assets/1.jpg";
import firstDateImg from "../../public/assets/date.jpg";
import firstflowerImg from "../../public/assets/firstf.jpg";

/* module-level so Postcard/Vidcard can pause/resume the scroller */
let lenisInstance = null;

/* ======================================================
   SMOOTH SCROLL (Lenis)
====================================================== */

function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });
    lenisInstance = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  return null;
}

/* ======================================================
   BOOK CONTENT
====================================================== */

const sheets = [
  {
    type: "cover",
    front: {
      title: "کوچولوم :)",
      subtitle: "هر لحظه جایی اینجا دارد.",
      author: "با تموم وحودم، برای تو",
      date: "1405/7/14",
    },
    back: {
      eyebrow: "یک کادو کوچیک",
      title: "برای خوشگل بابا",
      paragraphs: [
        "برای کسی که باعث روشنایی در زندگی من شد.",
        "این کتاب رو نوشتم تا خاطراتمون رو جایی خاص نگه دارم. هر صفحه یک فکر، یک لحظه، یا چیزی رو در خودش داره که هرگز نمی‌خوام فراموششون کنم.",
      ],
      signature: "با تموم وحودم، برای تو",
    },
  },
  {
    front: {
      number: "۰۱",
      eyebrow: "فصل اول",
      title: "آغاز",
      paragraphs: [
        "هر داستان زیبا آغازی دارد. داستان ما با لحظه‌هایی شروع شد که حتی در ابتدا هم معمولی نبود .",
        "نمی‌دانستم که یک گفتگوی ساده می‌تواند چیزی شود که این‌قدر به یاد بسپارم. گفتگوهای کوچک، پیام‌های تصادفی و اینکه چطور کم‌کم منتظر شنیدن از تو می‌شدم را به یاد می‌آورم.",
        "به‌نوعی، حتی ساده‌ترین کلمات وقتی از تو می‌آمدند، خاص می‌شدند.",
      ],
      date: "روزی که داستان ما شروع شد",
    },
    back: {
      number: "۰۲",
      eyebrow: "اولین لحظه‌ها",
      title: "اولین چتمون",
      postcard: firstConversationsImg,
      paragraphs: [],
      date: "خاطره‌ای که ارزش نگه‌داشتن دارد (1405/7/17)",
    },
  },
  {
    front: {
      number: "۰۳",
      eyebrow: "فصل دوم",
      title: "نزدیک‌تر شدن",
      paragraphs: [
        "کم‌کم شروع کردم به کشف همه چیزهای کوچیکی که تو رو خاص می‌کرد.",
        "سعی کردیم هم دیگه رو بشناسیم،درک کنیم و راهی رو شروغ کنیم که برای هر دومون ساده نبود اما خواستنی بود انگار برای هم ساخته شده بودیم و تو تموم سختی ها همو پیدا کردیم",
        "لبخندت، شخصیتت، طرز نگاهت به چیزها، و همه اون جزئیات کوچکی که تو رو از بقیه متفاوت می‌کرد.",
      ],
      date: "شناختن تو",
    },
    back: {
      number: "۰۴",
      eyebrow: "شروع",
      title: "اولین دیتی که گذاشتیم",
      postcard: firstDateImg,
      paragraphs: [],
      date: "جزئیاتی که به یاد دارم (1405/7/21)",
    },
  },
  {
    front: {
      number: "۰۵",
      title: "اولین دیتمون:)",
      paragraphs: [
        "اولین دیتمون اینجوری بود که من فکر میکردم ساعت های 4 میریم بیرون و اینکه با خودم گفتم 1 و خورده ای میرم حموم بعد میام آماده میشیم میام پیشت که گفتی نه ساعت 4 باید برم دنبال خالم ساعت 2 بیا حسین  :/",
        "اینحوری بودم که وات د فاک چجوری آماده شم برم سمتش یه دوش گرفتم اومدم سممت تیپ ساده زده بودی با پژو پارس اومدی گفتی بیا دنبالم رفتیم پشت شهرکتون تا ماشینتونو پارک کنی با ماشین من بریم حرف بزنیم",
        "پیاده شدم در ماشین رو باز کردم نشستی گفتم خیلی خوشگل شدی :)",
        "خجالت کشیدی اما لبخند زدی همون برام کافی بود...",
      ],
      date: "قدم اول حضوری (1405/7/22)",
    },
    back: {
      number: "۰۶",
      paragraphs: [
        "میخاستم ببرمت کافه ولی گفتی بمونه برا بعدا الان بریم صحبت کنیم بعدش  رفتیم سمت دریاچه چیتکر پارک کردم نشستیم درمورد گذشتمون و زخمایی که داشتیم صحبت کردم هم من گفتم هم تو ",
        "وقتی داشتی از زخمات میگفتی نمیدونم دست خودت نبود یا من فرد امن تو بودم جلوم بغض کردی از چشمات اشک اومد قلبم به درد اومد دست خودم نبود ",
        "نا خداگاه بغلت کردم و سرتو بوس کردم :)))",
      ],
      date: "قدم اول حضوری (1405/7/22)",
    },
  },
  {
    front: {
      number: "۰۷",
      eyebrow: "فصل چهارم",
      title: "لبه پرتگاه",
      paragraphs: [
        "اون شب که یهو جوابمو ندادی انگار داشت قلبم از جا در میومد حالم خوب نبود اما بیشتر برام مهم بود که چی به کوچولوم گذشته که میخاد دیگ جواب منو نده که همچین تصمیم سختیو گرفته",
        "چون آگاه بودم که تو هم منو دوست داری:)",
        "گفتم میرم دم خونشون میشینم تا حالش خوب نشه تا جوابمو نده تا نبینمش برنمیگردم:)",
        "آسون نبود چون 44 بار زنگ زدم جواب نداد بچم فدا سرش 45 مین بار جوابم رو داد و اومد پایین پیشم رفتیم پارک حرف زدیم",
        "دومین بهترین تصمیمم بود که اومدم موندم تا بیای پیشم,اولینش انتخابت بود:)",
      ],
      date: "اولین و سخت ترین شب (1405/7/29)",
    },
    back: {
      number: "۰۸",
      eyebrow: "زندگی بعد مرگ",
      title: "بهترین روز",
      paragraphs: [
        "میخوام کوتاه بگم",
        "بعد اون شب بهترین روزی که میشد داشت امروز بود که روز پسر هم بود اومدی گفتی میخای از دلم در بیاری رفتیم بیرون مهمونم کردی ازم معذرت خواستی و از همه مهم تر برام گل خریدی,اولین گل زنذگیم از مهم ترین آدم زندگیم گرفتم,ممنون خوشگل بابا <3",
      ],
      date: "روز منو تو (1405/7/30)",
      signature: "از تمام قلب و روحم",
    },
  },
  {
    front: {
      number: "۰۹",
      title: "ꕤ",
      postcard: firstflowerImg,
      date: "روز منو تو (1405/7/30)",
    },
    back: {
      number: "۱۰",
      eyebrow: "نامه‌ای برای تو",
      title: "برای تو، همیشه",
      paragraphs: [
        "ممنون که بخشی از زندگی من هستی و برای همه لحظه‌هایی که برایم این‌قدر معنا پیدا کرده‌اند.",
        "نمی‌دانم هر صفحه آینده چه شکلی خواهد بود، اما امیدوارم همیشه دلایل زیبایی برای لبخند زدن پیدا کنیم.",
      ],
      date: "از اعماق قلبم نوشته شده",
      signature: "از تمام قلب و روحم",
    },
  },
  // {
  //   front: {
  //     number: "۱۱",
  //     eyebrow: "میمونه",
  //     title: "اون میمونه :)",
  //     paragraphs: [
  //       "کوچولو میمونه چون میدونه ما کسیو جز هم نداریم,کوچولو بابا حواسش به من هست نمیزاره اینجوری بمونم :)",
  //     ],
  //     date: "من اونقدرا هم قوی نیستم...",
  //   },
  //   back: {
  //     number: "۱۲",
  //     eyebrow: "پرتگاه",
  //     postvid: "/assets/me.mp4",
  //     date: "نکن:)",
  //   },
  // },
  {
    front: {
      number: "11",
      eyebrow: "یک فکر آخر",
      title: "پایان نیست",
      paragraphs: ["بیشتر از این حرفا این کتاب ادامه داره و داره و ..."],
      date: "ادامه دارد",
    },
    back: {
      type: "backCover",
      title: "پایان",
      subtitle: "پایان این کتاب. نه پایان داستان ما.",
      author: "برای همیشه و همیشه <3",
    },
  },
];

const TOTAL = sheets.length;

/* ======================================================
   SEA CURSOR
====================================================== */

function SeaCursor() {
  const canvasRef = useRef(null);
  const points = useRef([]);
  const raf = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e) => {
      points.current.push({
        x: e.clientX,
        y: e.clientY,
        life: 1,
      });
      if (points.current.length > 60) points.current.shift();
    };
    window.addEventListener("pointermove", onMove);

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      points.current.forEach((p) => {
        p.life -= 0.025;
      });
      points.current = points.current.filter((p) => p.life > 0);

      if (points.current.length > 1) {
        for (let i = 1; i < points.current.length; i++) {
          const p0 = points.current[i - 1];
          const p1 = points.current[i];
          const life = (p0.life + p1.life) / 2;

          ctx.beginPath();
          const wave = Math.sin((i + performance.now() / 200) * 0.4) * 9;
          ctx.moveTo(p0.x, p0.y + wave * 0.5);
          ctx.quadraticCurveTo(
            (p0.x + p1.x) / 2,
            (p0.y + p1.y) / 2 + wave,
            p1.x,
            p1.y + wave * 0.5,
          );
          ctx.strokeStyle = `rgba(104, 192, 202, ${life * 0.55})`;
          ctx.lineWidth = 2 + life * 5;
          ctx.lineCap = "round";
          ctx.stroke();
        }

        for (let i = 1; i < points.current.length; i++) {
          const p0 = points.current[i - 1];
          const p1 = points.current[i];
          const life = (p0.life + p1.life) / 2;

          ctx.beginPath();
          const wave = Math.cos((i + performance.now() / 180) * 0.35) * 11;
          ctx.moveTo(p0.x, p0.y + wave * 0.6);
          ctx.quadraticCurveTo(
            (p0.x + p1.x) / 2,
            (p0.y + p1.y) / 2 - wave,
            p1.x,
            p1.y + wave * 0.6,
          );
          ctx.strokeStyle = `rgba(15, 126, 136, ${life * 0.35})`;
          ctx.lineWidth = 2 + life * 3.5;
          ctx.stroke();
        }
      }

      const head = points.current[points.current.length - 1];
      if (head) {
        const g = ctx.createRadialGradient(
          head.x,
          head.y,
          0,
          head.x,
          head.y,
          28,
        );
        g.addColorStop(0, "rgba(104, 192, 202, 0.9)");
        g.addColorStop(0.5, "rgba(104, 192, 202, 0.3)");
        g.addColorStop(1, "rgba(104, 192, 202, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 28, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "rgba(230, 246, 248, 0.95)";
        ctx.beginPath();
        ctx.arc(head.x, head.y, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      raf.current = requestAnimationFrame(draw);
    };
    raf.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[100]"
    />
  );
}

/* ======================================================
   POSTCARD (with click-to-zoom lightbox)
====================================================== */

function Postcard({ src, alt }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenisInstance?.stop();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      lenisInstance?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!src) return null;

  const imgSrc = typeof src === "string" ? src : src.src;

  return (
    <>
      <div className="relative my-3 flex justify-center sm:my-5">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="بزرگ کردن تصویر"
          className="relative inline-block max-w-[80%] cursor-zoom-in sm:max-w-[45%]"
        >
          <div className="pointer-events-none absolute -top-2 left-1/2 z-20 h-2 w-6 -translate-x-1/2 -rotate-3 bg-[#d8c9a8]/80 shadow-sm xl:h-5 xl:w-14" />
          <div className="pointer-events-none absolute -bottom-2 right-2 z-20 h-2 w-6 rotate-2 bg-[#d8c9a8]/80 shadow-sm xl:right-3 xl:h-5 xl:w-14" />

          <div className="relative overflow-hidden rounded-sm bg-white p-1.5 shadow-[0_8px_22px_rgba(60,40,20,0.4)] sm:p-2">
            <img
              src={imgSrc}
              alt={alt || "خاطره"}
              loading="lazy"
              className="block h-auto max-h-[25vh] w-auto max-w-full object-contain xl:max-h-[40vh]"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div className="pointer-events-none absolute inset-1.5 border border-[#c9b48f]/50 sm:inset-2" />
          </div>
        </button>
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setOpen(false)}
                className="fixed inset-0 z-[999] flex cursor-zoom-out items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
              >
                <motion.img
                  src={imgSrc}
                  alt={alt || "خاطره"}
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.85, opacity: 0 }}
                  transition={{ type: "spring", damping: 22, stiffness: 220 }}
                  className="max-h-[90vh] max-w-[92vw] cursor-default rounded-lg object-contain shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                />

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="بستن"
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl leading-none text-white transition hover:bg-white/20"
                >
                  ×
                </button>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}

/* ======================================================
   VIDCARD (video version of Postcard)
   - inline: muted, loop, autoplay, playsInline
   - lightbox: controls + sound
====================================================== */

function Vidcard({ src, alt }) {
  const [open, setOpen] = useState(false);
  const inlineRef = useRef(null);
  const modalRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenisInstance?.stop();
    // pause the small inline video while the modal is open
    inlineRef.current?.pause();

    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      lenisInstance?.start();
      window.removeEventListener("keydown", onKey);
      // resume inline preview when closing
      inlineRef.current?.play?.().catch(() => {});
    };
  }, [open]);

  if (!src) return null;

  const vidSrc = typeof src === "string" ? src : src.src;

  return (
    <>
      <div className="relative my-3 flex justify-center sm:my-5">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="بزرگ کردن ویدیو"
          className="relative inline-block max-w-[80%] cursor-zoom-in sm:max-w-[55%]"
        >
          <div className="pointer-events-none absolute -top-2 left-1/2 z-20 h-2 w-6 -translate-x-1/2 -rotate-3 bg-[#d8c9a8]/80 shadow-sm xl:h-5 xl:w-14" />
          <div className="pointer-events-none absolute -bottom-2 right-2 z-20 h-2 w-6 rotate-2 bg-[#d8c9a8]/80 shadow-sm xl:right-3 xl:h-5 xl:w-14" />

          <div className="relative overflow-hidden rounded-sm bg-white p-1.5 shadow-[0_8px_22px_rgba(60,40,20,0.4)] sm:p-2">
            <video
              ref={inlineRef}
              src={vidSrc}
              muted
              loop
              autoPlay
              playsInline
              preload="metadata"
              className="block h-auto max-h-[25vh] w-auto max-w-full object-contain xl:max-h-[40vh]"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div className="pointer-events-none absolute inset-1.5 border border-[#c9b48f]/50 sm:inset-2" />
            {/* small play badge */}
            <span className="pointer-events-none absolute bottom-2 left-2 z-20 flex h-6 w-6 items-center justify-center rounded-full bg-black/55 text-[10px] text-white">
              ▶
            </span>
          </div>
        </button>
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setOpen(false)}
                className="fixed inset-0 z-[999] flex cursor-zoom-out items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
              >
                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.85, opacity: 0 }}
                  transition={{ type: "spring", damping: 22, stiffness: 220 }}
                  className="cursor-default"
                  onClick={(e) => e.stopPropagation()}
                >
                  <video
                    ref={modalRef}
                    src={vidSrc}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[90vh] max-w-[92vw] rounded-lg object-contain shadow-2xl"
                  />
                </motion.div>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="بستن"
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl leading-none text-white transition hover:bg-white/20"
                >
                  ×
                </button>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}

/* ======================================================
   PAPER FACE
====================================================== */

function PaperFace({ data, sheetType, isFront }) {
  const isDarkCover =
    (sheetType === "cover" && isFront) ||
    data.type === "cover" ||
    data.type === "backCover";

  if (isDarkCover) {
    return (
      <div
        dir="rtl"
        className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#033f4b] p-5 text-center text-[#d9f1f5] sm:p-7"
      >
        <div className="absolute inset-2.5 border border-[#68c0ca]/60 sm:inset-3" />
        <div className="absolute inset-4 border border-[#68c0ca]/25 sm:inset-5" />

        <span className="mb-2 text-xl text-[#68c0ca] sm:mb-8 xl:text-3xl">
          ✦
        </span>

        {data.eyebrow && (
          <p className="mb-4 text-[8px] uppercase tracking-[0.3em] text-[#68c0ca]/80 sm:mb-5 sm:text-[11px] sm:tracking-[0.35em]">
            {data.eyebrow}
          </p>
        )}

        <h2 className="max-w-full font-serif text-3xl leading-tight xl:text-5xl">
          {data.title}
        </h2>

        <div className="my-5 h-px w-12 bg-[#68c0ca] sm:my-7 sm:w-16" />

        <p className="max-w-[200px] font-serif text-[10px] italic leading-1 text-[#a8dde4] xl:max-w-[260px] xl:text-sm xl:leading-7">
          {data.subtitle || data.paragraphs?.join(" ")}
        </p>

        {data.signature && (
          <p className="mt-6 font-serif text-xs italic text-[#b8e5eb] sm:mt-8 sm:text-sm">
            {data.signature}
          </p>
        )}

        <span className="mb-2  text-xl text-[#68c0ca] sm:mt-8 xl:text-3xl">
          ✦
        </span>

        <p className="mt-4 text-[9px] uppercase tracking-[0.3em] text-[#8fd3dc] sm:mt-5 sm:text-[10px]">
          {data.author || ""}
        </p>

        {data.date && (
          <p className="mt-5 text-[10px] tracking-widest text-[#6fbfca] sm:mt-8 sm:text-[11px]">
            {data.date}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      dir="rtl"
      className="relative flex h-full w-full flex-col overflow-hidden bg-[#eee5d3] px-4 py-5 text-[#423329] sm:px-8 sm:py-9"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0px, transparent 22px, rgba(125,99,70,0.22) 23px)",
        }}
      />

      <div className="pointer-events-none absolute inset-1.5 border border-[#bca98c]/50 sm:inset-2" />

      <div className="relative z-10 flex h-full flex-col">
        <div className="mb-4 flex items-center justify-between border-b border-[#c6b69b] pb-2.5 sm:mb-6 sm:pb-3">
          <span className="text-[6px] uppercase tracking-[0.2em] text-[#92795d] sm:text-[9px] sm:tracking-[0.25em]">
            {data.eyebrow}
          </span>

          <span className="font-serif text-[10px] text-[#92795d] sm:text-xs">
            {data.number}
          </span>
        </div>

        <p className="mb-2 text-[6px] hidden lg:block uppercase tracking-[0.2em] text-[#a18767] sm:mb-3 sm:text-[8px] sm:tracking-[0.25em]">
          خاطره‌ای برای نگه‌داشتن
        </p>

        <h2 className="mb-3 font-serif text-xs leading-tight sm:mb-5 xl:text-3xl">
          {data.title}
        </h2>

        <div className="mb-3 h-px w-8 bg-[#ad906b] sm:mb-4 sm:w-10" />

        {data.postcard && <Postcard src={data.postcard} alt={data.title} />}
        {data.postvid && <Vidcard src={data.postvid} alt={data.title} />}

        <div className=" font-serif text-[9px] text-justify leading-5 text-[#645344] xl:leading-10  xl:text-xs ">
          {data.paragraphs?.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {data.signature && (
          <p className="mt-4 font-serif text-[7px] italic text-[#977956] sm:mt-6 xl:text-xs">
            {data.signature}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between border-t border-[#c6b69b] pt-2.5 sm:pt-3">
          <span className="font-serif text-[7px] italic text-[#92795d] sm:text-[8px]">
            {data.date}
          </span>

          <span className="font-serif text-[10px] text-[#92795d] sm:text-xs">
            {data.number}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ======================================================
   3D BOOK SHEET  (RTL: spine on the right)
====================================================== */

function BookSheet({ data, index, progress }) {
  const start = index / TOTAL;
  const end = (index + 1) / TOTAL;

  const transform = useTransform(progress, (p) => {
    const t = Math.min(1, Math.max(0, (p - start) / (end - start)));
    const rot = 180 * t;
    const base = (index + 1) * 0.6;
    const zVal = -base + t * base * 2;
    return `translateZ(${zVal}px) rotateY(${rot}deg)`;
  });

  const frontOpacity = useTransform(progress, (p) => {
    const t = Math.min(1, Math.max(0, (p - start) / (end - start)));
    return t >= 0.5 ? 0 : 1;
  });

  return (
    <motion.div
      className="absolute inset-0 h-full w-full"
      style={{
        transform,
        transformOrigin: "100% 50%",
        transformStyle: "preserve-3d",
      }}
    >
      <motion.div
        className="absolute inset-0 h-full w-full overflow-hidden rounded-l-[3px] shadow-[inset_8px_0_12px_rgba(0,0,0,0.08)]"
        style={{
          backfaceVisibility: "hidden",
          opacity: frontOpacity,
        }}
      >
        <PaperFace data={data.front} sheetType={data.type} isFront={true} />
      </motion.div>

      <div
        className="absolute inset-0 h-full w-full overflow-hidden rounded-r-[3px] shadow-[inset_-8px_0_12px_rgba(0,0,0,0.08)]"
        style={{
          transform: "rotateY(180deg)",
          backfaceVisibility: "hidden",
        }}
      >
        <PaperFace data={data.back} sheetType={data.type} isFront={false} />
      </div>
    </motion.div>
  );
}

/* ======================================================
   BOOK  (RTL: spine on the right)
====================================================== */

function Book({ progress }) {
  const firstEnd = 1 / TOTAL;
  const lastStart = (TOTAL - 1) / TOTAL;
  const closeStart = lastStart + 0.6 / TOTAL;

  const showStack = useTransform(progress, (p) => {
    if (p <= 0.002) return 0;
    if (p >= closeStart) return 0;

    if (p < firstEnd * 0.5) {
      return Math.max(0, (p - firstEnd * 0.15) / (firstEnd * 0.35));
    }
    if (p > lastStart) {
      return Math.max(0, 1 - (p - lastStart) / ((1 / TOTAL) * 0.6));
    }
    return 1;
  });

  const closeShift = useTransform(progress, [closeStart, 1], ["0%", "-50%"]);

  return (
    <motion.div
      className="relative h-full w-full"
      style={{
        perspective: "1600px",
        perspectiveOrigin: "50% 50%",
        transformStyle: "preserve-3d",
        x: closeShift,
      }}
    >
      <div
        className="absolute right-0 top-0 h-full w-[10px] rounded-r-sm bg-gradient-to-l from-[#021a20] via-[#0a5866] to-[#022b33] sm:w-[13px]"
        style={{ transform: "translateZ(-12px)" }}
      />

      <motion.div
        className="absolute right-[3%] top-[3%] h-[94%] w-[96%] rounded-l-md bg-[#9fc9cf]"
        style={{ transform: "translateZ(-9px)", opacity: showStack }}
      />
      <motion.div
        className="absolute right-[2%] top-[2%] h-[96%] w-[96%] rounded-l-md bg-[#d3e8ea]"
        style={{ transform: "translateZ(-6px)", opacity: showStack }}
      />

      {sheets.map((sheet, index) => (
        <BookSheet key={index} data={sheet} index={index} progress={progress} />
      ))}
    </motion.div>
  );
}

/* ======================================================
   MAIN PAGE
====================================================== */

export default function Home() {
  const bookRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: bookRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    damping: 25,
    stiffness: 200,
    mass: 0.5,
    restDelta: 0.001,
    restSpeed: 0.001,
  });

  const titleOpacity = useTransform(
    smoothProgress,
    [0, 0.04, 0.1],
    [1, 0.7, 0],
  );

  const hintOpacity = useTransform(smoothProgress, [0, 0.04, 0.1], [1, 1, 0]);

  const progressWidth = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  const zoom = useTransform(smoothProgress, [0, 1 / TOTAL], [0.78, 1]);

  const spineOffset = useTransform(
    smoothProgress,
    [0, 1 / TOTAL, 1 / TOTAL + 0.001],
    ["0%", "-50%", "-50%"],
  );

  return (
    <main
      dir="rtl"
      className="min-h-screen cursor-none bg-[#0b2a2e] font-sans text-[#e6f6f8]"
    >
      <SmoothScroll />

      <section
        ref={bookRef}
        style={{ height: `${100 + TOTAL * 28}vh` }}
        className="relative"
      >
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#0f7e88_0%,#0a4a52_55%,#06252a_100%)]" />

          <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(#68c0ca_0.6px,transparent_0.6px)] [background-size:5px_5px]" />

          <motion.div
            animate={{
              opacity: [0.1, 0.2, 0.1],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#68c0ca] blur-[100px] sm:h-[450px] sm:w-[450px] sm:blur-[140px]"
          />

          <motion.div
            style={{ opacity: titleOpacity }}
            className="absolute left-0 top-[5%] z-50 w-full text-center"
          >
            <p className="mb-1.5 text-[8px] hidden lg:block uppercase tracking-[0.35em] text-[#68c0ca]/70 sm:mb-2 sm:text-[10px] sm:tracking-[0.45em]">
              یک مجموعه خاص
            </p>

            <h1 className="font-serif text-md tracking-wide text-[#e6f6f8] xl:text-4xl">
              خاطرات ما
            </h1>
          </motion.div>

          <div className="relative z-10 flex h-full w-full items-center justify-center">
            <motion.div
              style={{
                scale: zoom,
                x: spineOffset,
              }}
              className="relative"
            >
              <div className="relative h-[min(58vh,360px)] w-[min(72vw,300px)] sm:h-[min(90vh,720px)] sm:w-[min(44vw,620px)]">
                <Book progress={smoothProgress} />
              </div>
            </motion.div>
          </div>

          <motion.div
            style={{ opacity: hintOpacity }}
            className="absolute bottom-[6%] z-50 flex w-full flex-col items-center gap-2 text-[#68c0ca]/75 sm:gap-3"
          >
            <span className="text-[8px] hidden lg:block uppercase tracking-[0.3em] sm:text-[10px] sm:tracking-[0.4em]">
              برای ورق زدن صفحه‌ها اسکرول کن
            </span>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
              className="h-8 w-px hidden lg:block bg-[#68c0ca]/50 sm:h-10"
            />
          </motion.div>

          <div className="absolute bottom-4 left-1/2 z-50 h-px w-28 -translate-x-1/2 bg-[#68c0ca]/20 sm:w-36">
            <motion.div
              style={{ width: progressWidth }}
              className="h-full bg-[#68c0ca]"
            />
          </div>
        </div>
      </section>

      <SeaCursor />
    </main>
  );
}
