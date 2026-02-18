import { motion } from "framer-motion";

const AuroraBackground = () => {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden">

      <motion.div
        animate={{ x: [0, 200, -200, 0], y: [0, -150, 150, 0] }}
        transition={{ repeat: Infinity, duration: 25, ease: "easeInOut" }}
        className="absolute w-[800px] h-[800px] bg-indigo-500/20 blur-3xl rounded-full"
      />

      <motion.div
        animate={{ x: [0, -250, 250, 0], y: [0, 200, -200, 0] }}
        transition={{ repeat: Infinity, duration: 35, ease: "easeInOut" }}
        className="absolute right-0 w-[700px] h-[700px] bg-purple-500/15 blur-3xl rounded-full"
      />

    </div>
  );
};

export default AuroraBackground;
