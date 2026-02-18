import { motion } from "framer-motion";
import { Shield, BarChart3, Clock, Sparkles, Activity, Layers } from "lucide-react";

const Features = () => {
  return (
    <section id="features" className="relative py-52">

      <div className="absolute top-0 left-0 w-full h-px bg-white/5" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.08),transparent_60%)]" />

      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-28">
          <h2 className="text-6xl md:text-7xl font-semibold tracking-tight text-white">
            Built for modern focus.
          </h2>
          <p className="text-neutral-400 mt-6 text-lg">
            A complete system designed to protect your attention
            and amplify meaningful output.
          </p>
        </div>

        {/* Balanced Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Image Feature 1 */}
          <motion.div
            whileHover={{ y: -6 }}
            className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-12"
          >
            <div className="flex items-center gap-3 text-indigo-400">
              <Shield size={20} />
              <span className="text-sm uppercase tracking-wide">
                Distraction Blocking
              </span>
            </div>

            <p className="text-neutral-400 mt-6 leading-relaxed">
              Automatically silence notifications and remove digital noise
              while you’re in a focus session.
            </p>

            <img
              src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg"
              alt=""
              className="mt-10 rounded-2xl border border-white/10"
            />
          </motion.div>

          {/* Analytics */}
          <motion.div
            whileHover={{ y: -6 }}
            className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-12"
          >
            <BarChart3 size={20} className="text-indigo-400" />

            <h3 className="text-2xl font-semibold text-white mt-6">
              Deep Analytics
            </h3>

            <p className="text-neutral-400 mt-6 leading-relaxed">
              Visualize your focus patterns, track consistency,
              and measure productivity growth over time.
            </p>
          </motion.div>

          {/* Smart Cycles */}
          <motion.div
            whileHover={{ y: -6 }}
            className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-12"
          >
            <Clock size={20} className="text-indigo-400" />

            <h3 className="text-2xl font-semibold text-white mt-6">
              Smart Focus Cycles
            </h3>

            <p className="text-neutral-400 mt-6 leading-relaxed">
              Structured intervals built to maximize clarity,
              stamina, and sustainable deep work.
            </p>
          </motion.div>

          {/* Minimal Interface */}
          <motion.div
            whileHover={{ y: -6 }}
            className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-12"
          >
            <Sparkles size={20} className="text-indigo-400" />

            <h3 className="text-2xl font-semibold text-white mt-6">
              Minimal Interface
            </h3>

            <p className="text-neutral-400 mt-6 leading-relaxed">
              Clean and distraction-free design that blends into
              your workflow without overwhelming you.
            </p>
          </motion.div>

          {/* Image Feature 2 */}
          <motion.div
            whileHover={{ y: -6 }}
            className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-12"
          >
            <div className="flex items-center gap-3 text-indigo-400">
              <Activity size={20} />
              <span className="text-sm uppercase tracking-wide">
                Session Tracking
              </span>
            </div>

            <p className="text-neutral-400 mt-6 leading-relaxed">
              Maintain a history of every focus session and
              build long-term discipline.
            </p>

            <img
              src="https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg"
              alt=""
              className="mt-10 rounded-2xl border border-white/10"
            />
          </motion.div>

          {/* Workflow Layers */}
          <motion.div
            whileHover={{ y: -6 }}
            className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-12"
          >
            <Layers size={20} className="text-indigo-400" />

            <h3 className="text-2xl font-semibold text-white mt-6">
              Workflow Layers
            </h3>

            <p className="text-neutral-400 mt-6 leading-relaxed">
              Organize tasks and sessions in structured layers
              that align with your creative process.
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Features;
