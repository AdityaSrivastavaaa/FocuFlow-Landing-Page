import Hero from "../components/sections/Hero";
import TimerPreview from "../components/sections/TimerPreview";
import Features from "../components/sections/Features";
import Philosophy from "../components/sections/Philosophy";
import Pricing from "../components/sections/Pricing";
import Testimonials from "../components/sections/Testimonials";
import CTA from "../components/sections/CTA";
import Footer from "../components/layout/Footer";

const Home = () => {
  return (
    <>
      <Hero />
      <TimerPreview />
      <Features />
      <Philosophy />
      <Pricing />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
};

export default Home;
