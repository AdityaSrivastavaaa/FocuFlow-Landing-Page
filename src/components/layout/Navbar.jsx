import { useEffect, useState } from "react";
import Button from "../ui/Button";
import ThemeToggle from "../ui/ThemeToggle";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-black/70 border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-lg font-semibold tracking-tight text-white">
          FocusFlow
        </h1>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-10 text-sm text-neutral-400">
          <a href="#features" className="hover:text-white transition">
            Features
          </a>
          <a href="#pricing" className="hover:text-white transition">
            Pricing
          </a>
          <a href="#testimonials" className="hover:text-white transition">
            Reviews
          </a>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-5">
          <ThemeToggle />
          <Button>Get Started</Button>
        </div>

      </div>
    </div>
  );
};

export default Navbar;
