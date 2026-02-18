import { motion, useMotionValue } from "framer-motion";
import { useEffect } from "react";

const CursorGlow = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX - 150);
      y.set(e.clientY - 150);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <motion.div
      style={{ x, y }}
      className="fixed w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -z-40"
    />
  );
};

export default CursorGlow;
