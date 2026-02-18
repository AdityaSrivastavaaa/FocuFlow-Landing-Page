import { motion } from "framer-motion";
import Button from "../ui/Button";
import ParallaxCard from "../ui/ParallaxCard";
const plans = [
  {
    name: "Starter",
    price: "$0",
    description: "For individuals building discipline.",
    features: [
      "25 min focus sessions",
      "Basic session tracking",
      "Minimal interface"
    ],
    highlighted: false
  },
  {
    name: "Pro",
    price: "$12",
    description: "For professionals serious about deep work.",
    features: [
      "Unlimited focus sessions",
      "Advanced analytics",
      "Session history",
      "Smart break cycles"
    ],
    highlighted: true
  },
  {
    name: "Enterprise",
    price: "$29",
    description: "For teams & high-performance environments.",
    features: [
      "Team analytics",
      "Custom workflows",
      "Priority support",
      "Advanced reporting"
    ],
    highlighted: false
  }
];

const Pricing = () => {
  return (
    <section id="pricing" className="relative py-60">

      <div className="absolute top-0 left-0 w-full h-px bg-white/5" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_30%,rgba(99,102,241,0.08),transparent_60%)]" />

      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h2 className="text-6xl md:text-7xl font-semibold tracking-tight text-white">
            Simple pricing.
          </h2>
          <p className="text-neutral-400 mt-6 text-lg">
            No complexity. Just powerful focus.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-10">

          {plans.map((plan, index) => (
            <ParallaxCard>
            <motion.div
              key={index}
              whileHover={{ y: -12 }}
              transition={{ duration: 0.3 }}
              className={`relative rounded-3xl p-12 backdrop-blur-xl border transition-all duration-300 ${
                plan.highlighted
                  ? "bg-white/[0.05] border-indigo-500 shadow-2xl shadow-indigo-500/20"
                  : "bg-white/[0.03] border-white/10 hover:border-white/20"
              }`}
            >
              {/* Highlight Badge */}
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-xs px-4 py-1 rounded-full tracking-wide">
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-semibold text-white">
                {plan.name}
              </h3>

              <p className="text-neutral-400 mt-4">
                {plan.description}
              </p>

              <div className="mt-10 flex items-baseline gap-2">
                <span className="text-6xl font-semibold text-white">
                  {plan.price}
                </span>
                <span className="text-neutral-400 text-lg">
                  /mo
                </span>
              </div>

              {/* Features */}
              <ul className="mt-10 space-y-4 text-neutral-400">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-12">
                <Button variant={plan.highlighted ? "primary" : "secondary"}>
                  {plan.highlighted ? "Upgrade Now" : "Get Started"}
                </Button>
              </div>

            </motion.div>
            </ParallaxCard>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Pricing;
