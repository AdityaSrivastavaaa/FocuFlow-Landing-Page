import { motion } from "framer-motion";
import Button from "../ui/Button";
import {  useScroll, useTransform } from "framer-motion";
const Hero = () => {
  const { scrollY } = useScroll();
const y = useTransform(scrollY, [0, 800], [0, 200]);
  return (
    
    <section className="relative pt-52 pb-44 text-center overflow-hidden">
<motion.div
  style={{ y }}
  className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-indigo-500/20 blur-3xl rounded-full -z-10"
/>
      {/* Glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-indigo-500/20 blur-3xl rounded-full -z-10" />

      <div className="max-w-6xl mx-auto px-6">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-7xl md:text-8xl font-semibold tracking-tight leading-[1.05]"
        >
          Deep work.
          <br />
          <span className="text-indigo-500">Zero distractions.</span>
        </motion.h1>

        <p className="text-xl text-neutral-400 mt-8 max-w-2xl mx-auto">
          A modern productivity environment designed
          to protect your attention and accelerate execution.
        </p>

        <div className="mt-10 flex justify-center gap-6">
          <Button>Start Free</Button>
          <Button variant="secondary">View Demo</Button>
        </div>

      </div>
    </section>
  );
};

export default Hero;
