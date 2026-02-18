import { motion } from "framer-motion";

const Philosophy = () => {
  return (
    <section className="relative py-64">

      {/* subtle divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-white/5" />

      {/* background glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_30%,rgba(99,102,241,0.1),transparent_60%)]" />

      <div className="max-w-5xl mx-auto px-6 text-center">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl font-semibold tracking-tight leading-[1.05] text-white"
        >
          Distraction is the enemy
          <br />
          <span className="bg-gradient-to-r from-indigo-400 to-indigo-600 bg-clip-text text-transparent">
            of meaningful progress.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="text-neutral-400 mt-10 text-xl max-w-2xl mx-auto leading-relaxed"
        >
          FocusFlow is built on a simple principle:
          remove friction, protect attention, and
          let your best work emerge naturally.
        </motion.p>

      </div>
    </section>
  );
};

export default Philosophy;
