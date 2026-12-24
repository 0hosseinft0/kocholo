"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const CORRECT_YEAR = "1385";
const CORRECT_MONTH = "05";
const CORRECT_DAY = "26";

const toEnDigits = (s) =>
  s
    .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d).toString())
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d).toString());

export default function LockPage() {
  const router = useRouter();
  const [year, setYear] = useState("");
  const [month, setMonth] = useState("");
  const [day, setDay] = useState("");
  const [error, setError] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const dayRef = useRef(null);
  const monthRef = useRef(null);
  const yearRef = useRef(null);

  const pad2 = (v) => v.trim().padStart(2, "0").slice(-2);

  const submit = (e) => {
    e?.preventDefault();
    const y = toEnDigits(year.trim());
    const m = pad2(toEnDigits(month));
    const d = pad2(toEnDigits(day));

    if (y === CORRECT_YEAR && m === CORRECT_MONTH && d === CORRECT_DAY) {
      setError(false);
      setLeaving(true);
      setTimeout(() => router.push("/oonagebere"), 450);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  const onKey = (e) => {
    if (e.key === "Enter") submit(e);
  };

  const handleDay = (e) => {
    const v = e.target.value.replace(/[^\d۰-۹٠-٩]/g, "").slice(0, 2);
    setDay(v);
    if (v.length === 2) monthRef.current?.focus();
  };

  const handleMonth = (e) => {
    const v = e.target.value.replace(/[^\d۰-۹٠-٩]/g, "").slice(0, 2);
    setMonth(v);
    if (v.length === 2) yearRef.current?.focus();
  };

  const handleYear = (e) => {
    const v = e.target.value.replace(/[^\d۰-۹٠-٩]/g, "").slice(0, 4);
    setYear(v);
  };

  const onBackspace = (e, prevRef) => {
    if (e.key === "Backspace" && e.target.value === "") {
      prevRef?.current?.focus();
    }
  };

  return (
    <main
      dir="rtl"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0b2a2e] font-sans text-[#e6f6f8]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#0f7e88_0%,#0a4a52_55%,#06252a_100%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(#68c0ca_0.6px,transparent_0.6px)] [background-size:5px_5px]" />

      <motion.div
        animate={{
          opacity: [0.1, 0.2, 0.1],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#68c0ca] blur-[100px] sm:h-[450px] sm:w-[450px] sm:blur-[140px]"
      />

      <AnimatePresence>
        {!leaving && (
          <motion.div
            key="gate"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.4 } }}
            transition={{ duration: 0.4 }}
            className="relative z-10 w-[min(90vw,420px)] rounded-2xl border border-[#68c0ca]/30 bg-[#033f4b]/85 p-6 text-center text-[#d9f1f5] shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-8"
          >
            <span className="mb-4 inline-block text-2xl text-[#68c0ca]">✦</span>

            <h2 className="mb-2 font-serif text-2xl leading-tight sm:text-3xl">
              قبل از باز کردن کتاب
            </h2>

            <p className="mb-6 font-serif text-[5px] tracking-widest text-[#68c0ca]/60 sm:text-xs sm:leading-7">
              برای دیدنش، یک تاریخ خاص را وارد کن.
            </p>

            <form onSubmit={submit} className="space-y-4">
              <div className="flex items-center justify-center gap-2">
                <div className="flex flex-col items-center">
                  <span className="mb-1 text-[9px] uppercase tracking-[0.25em] text-[#68c0ca]/70">
                    روز
                  </span>
                  <input
                    ref={dayRef}
                    inputMode="numeric"
                    maxLength={2}
                    value={day}
                    onChange={handleDay}
                    onKeyDown={(e) => {
                      onBackspace(e, monthRef);
                      onKey(e);
                    }}
                    placeholder="00"
                    className="h-12 w-14 rounded-lg border border-[#68c0ca]/35 bg-[#021a20]/60 text-center font-serif text-lg text-[#e6f6f8] outline-none transition focus:border-[#68c0ca] focus:ring-2 focus:ring-[#68c0ca]/40"
                  />
                </div>
                <span className="mt-5 text-xl text-[#68c0ca]/70">/</span>

                <div className="flex flex-col items-center">
                  <span className="mb-1 text-[9px] uppercase tracking-[0.25em] text-[#68c0ca]/70">
                    ماه
                  </span>
                  <input
                    ref={monthRef}
                    inputMode="numeric"
                    maxLength={2}
                    value={month}
                    onChange={handleMonth}
                    onKeyDown={(e) => {
                      onBackspace(e, yearRef);
                      onKey(e);
                    }}
                    placeholder="00"
                    className="h-12 w-14 rounded-lg border border-[#68c0ca]/35 bg-[#021a20]/60 text-center font-serif text-lg text-[#e6f6f8] outline-none transition focus:border-[#68c0ca] focus:ring-2 focus:ring-[#68c0ca]/40"
                  />
                </div>
                <span className="mt-5 text-xl text-[#68c0ca]/70">/</span>
                <div className="flex flex-col items-center">
                  <span className="mb-1 text-[9px] uppercase tracking-[0.25em] text-[#68c0ca]/70">
                    سال
                  </span>
                  <input
                    ref={yearRef}
                    inputMode="numeric"
                    maxLength={4}
                    value={year}
                    onChange={handleYear}
                    onKeyDown={(e) => {
                      onBackspace(e, null);
                      onKey(e);
                    }}
                    placeholder="0000"
                    className="h-12 w-20 rounded-lg border border-[#68c0ca]/35 bg-[#021a20]/60 text-center font-serif text-lg text-[#e6f6f8] outline-none transition focus:border-[#68c0ca] focus:ring-2 focus:ring-[#68c0ca]/40"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-lg border border-[#68c0ca]/50 bg-[#68c0ca]/15 py-2.5 font-serif text-sm text-[#d9f1f5] transition hover:bg-[#68c0ca]/25 active:scale-[0.99]"
              >
                باز کردن کتاب
              </button>

              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-[10px] text-[#ffb4b4]"
                  >
                    تاریخ درست نیست، دوباره امتحان کن.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
