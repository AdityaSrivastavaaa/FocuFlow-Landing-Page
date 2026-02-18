import Home from "./pages/Home";
import Navbar from "./components/layout/Navbar";
import ScrollProgress from "./components/ui/ScrollProgress";
import AuroraBackground from "./components/ui/AuroraBackground";
import CursorGlow from "./components/ui/CursorGlow";
import { motion } from "framer-motion";
function App() {
  return (
    <>
    
      <CursorGlow />
      <ScrollProgress />
      <Navbar />
     <motion.div
  initial={{ opacity: 0, scale: 0.98 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8 }}
>
  <Home />
</motion.div>

    </>
  );
}

export default App;
