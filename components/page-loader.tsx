"use client";

import { business } from "@/lib/data";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function PageLoader({ onComplete }: { onComplete?: () => void }) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const doneRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    doneRef.current = false;
    document.body.style.overflow = "hidden";
    const start = performance.now();
    const duration = 1450;
    let frame = 0;
    let hold: ReturnType<typeof setTimeout> | undefined;
    let safety: ReturnType<typeof setTimeout> | undefined;

    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      cancelAnimationFrame(frame);
      if (hold) clearTimeout(hold);
      if (safety) clearTimeout(safety);
      setProgress(100);
      setVisible(false);
      document.body.style.overflow = "";
      window.setTimeout(() => onCompleteRef.current?.(), 80);
    };

    const tick = (now: number) => {
      if (doneRef.current) return;
      const t = Math.min(1, (now - start) / duration);
      setProgress(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) frame = requestAnimationFrame(tick);
      else hold = setTimeout(finish, 200);
    };

    frame = requestAnimationFrame(tick);
    safety = setTimeout(finish, 2800);
    return () => {
      cancelAnimationFrame(frame);
      if (hold) clearTimeout(hold);
      if (safety) clearTimeout(safety);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45 } }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_40%_30%,rgba(245,166,35,0.2),transparent_55%)]" />
          <div className="relative z-10 flex flex-col items-center px-6">
            <motion.div
              className="mb-5 flex h-16 items-center justify-center gap-0.5 rounded-xl bg-navy-deep px-4 font-heading text-2xl font-black tracking-tight"
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 180, damping: 14 }}
            >
              <span className="text-gold">K</span>
              <span className="text-gold">G</span>
              <span className="text-white">N</span>
            </motion.div>
            <p className="font-heading text-xl font-bold uppercase tracking-wide text-white sm:text-2xl">
              {business.name}
            </p>
            <p className="mt-2 text-center text-xs uppercase tracking-[0.2em] text-gold">
              Loading materials…
            </p>
            <div className="mt-8 h-1.5 w-52 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gold"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
