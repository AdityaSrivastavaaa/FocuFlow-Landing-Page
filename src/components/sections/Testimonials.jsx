import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Aarav Mehta",
    role: "Product Designer",
    image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
    text: "FocusFlow helped me double my weekly output. It’s beautifully minimal and powerful."
  },
  {
    name: "Riya Sharma",
    role: "Software Engineer",
    image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
    text: "Finally a productivity tool that actually respects my attention."
  },
  {
    name: "Daniel Kim",
    role: "Founder",
    image: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg",
    text: "This feels like it was built for deep thinkers. Clean, calm, focused."
  },
  {
    name: "Sophia Lee",
    role: "Content Strategist",
    image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
    text: "It blends into my workflow and keeps me accountable without distraction."
  }
];

const Testimonials = () => {
  return (
    <section className="relative py-60 overflow-hidden">

      {/* subtle divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-white/5" />

      {/* background glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_70%_40%,rgba(99,102,241,0.08),transparent_60%)]" />

      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-24">
          <h2 className="text-6xl md:text-7xl font-semibold tracking-tight text-white">
            Loved by builders.
          </h2>
        </div>

      </div>

      {/* Horizontal Scroll */}
      <div className="relative w-full overflow-hidden">

        <motion.div
          className="flex gap-8 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 25,
            ease: "linear"
          }}
        >
          {[...testimonials, ...testimonials].map((t, index) => (
            <div
              key={index}
              className="w-[380px] rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/10 p-10 flex-shrink-0"
            >
              <p className="text-neutral-300 text-lg leading-relaxed">
                “{t.text}”
              </p>

              <div className="mt-8 flex items-center gap-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border border-white/10"
                />
                <div>
                  <div className="text-white font-medium">
                    {t.name}
                  </div>
                  <div className="text-neutral-500 text-sm">
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

      </div>

    </section>
  );
};

export default Testimonials;
