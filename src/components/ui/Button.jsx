import { motion, useMotionValue, useTransform } from "framer-motion";

const Button = ({ children, ...props }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-50, 50], [5, -5]);
  const rotateY = useTransform(x, [-50, 50], [-5, 5]);

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY }}
      whileTap={{ scale: 0.95 }}
      className="px-6 py-3 rounded-xl bg-indigo-500 text-white shadow-lg shadow-indigo-500/30"
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
