import { motion } from "framer-motion";
import Button from "../ui/Button";

const CTA = () => {
  return (
    <section className="relative py-72 text-center overflow-hidden">

      {/* top divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-white/5" />

      {/* large background glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.18),transparent_60%)]" />

      <div className="max-w-5xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl font-semibold tracking-tight leading-[1.05] text-white"
        >
          Protect your attention.
          <br />
          <span className="bg-gradient-to-r from-indigo-400 to-indigo-600 bg-clip-text text-transparent">
            Build something meaningful.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="text-neutral-400 mt-10 text-xl max-w-2xl mx-auto"
        >
          Join thousands of creators, builders, and thinkers
          who trust FocusFlow to protect their best work.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <Button>
            Start Free Today
          </Button>
        </motion.div>

      </div>
    </section>
  );
};

export default CTA;
