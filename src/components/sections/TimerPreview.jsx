import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Button from "../ui/Button";

const TOTAL_TIME = 1500;

const TimerPreview = () => {
  const [time, setTime] = useState(TOTAL_TIME);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setTime((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [running]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  const progress = (time / TOTAL_TIME) * 100;
  const radius = 110;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (progress / 100) * circumference;

  return (
    <section className="relative pb-56">

      {/* Soft floating glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-indigo-500/15 blur-3xl -z-10 rounded-full" />

      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm uppercase tracking-widest text-neutral-400"
        >
          Built-In Focus Timer
        </motion.p>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-6xl md:text-7xl font-semibold tracking-tight mt-6 text-white"
        >
          Stay in the zone.
        </motion.h2>

        <p className="text-neutral-400 mt-6 max-w-2xl mx-auto text-lg">
          A beautifully minimal timer that blends into your workflow
          while keeping you accountable.
        </p>

        {/* Floating Timer */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-24 flex flex-col items-center"
        >
          {/* Glow pulse when running */}
          {running && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute w-[400px] h-[400px] bg-indigo-500/20 blur-3xl rounded-full"
            />
          )}

          {/* Progress Ring */}
          <div className="relative flex items-center justify-center">

            <svg
              width="280"
              height="280"
              className="rotate-[-90deg]"
            >
              <circle
                cx="140"
                cy="140"
                r={radius}
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="6"
                fill="transparent"
              />

              <motion.circle
                cx="140"
                cy="140"
                r={radius}
                stroke="#6366f1"
                strokeWidth="6"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                transition={{ duration: 0.5 }}
              />
            </svg>

            {/* Time */}
            <div className="absolute text-center">
              <AnimatePresence mode="wait">
                <motion.h3
                  key={time}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="text-7xl font-semibold tracking-tight text-white"
                >
                  {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
                </motion.h3>
              </AnimatePresence>

              <div className="text-neutral-500 text-sm mt-3 uppercase tracking-wide">
                {running ? "Session Active" : "Ready"}
              </div>
            </div>

          </div>

          {/* Controls */}
          <div className="mt-14">
            <Button onClick={() => setRunning(!running)}>
              {running ? "Pause Session" : "Start Session"}
            </Button>
          </div>

          <div className="mt-10 text-neutral-500 text-sm">
            Today • 2h 30m focused
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default TimerPreview;
