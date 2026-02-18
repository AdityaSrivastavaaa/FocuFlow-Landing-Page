import { Github, Twitter, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative pt-24 pb-16">

      {/* subtle top divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-white/5" />

      {/* subtle glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.08),transparent_60%)]" />

      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-12 mb-20">

          {/* Brand */}
          <div>
            <h3 className="text-white text-2xl font-semibold tracking-tight">
              FocusFlow
            </h3>
            <p className="text-neutral-400 mt-4 leading-relaxed">
              A modern productivity system designed to protect
              your attention and elevate meaningful work.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-white font-medium mb-6">
              Product
            </h4>
            <ul className="space-y-4 text-neutral-400">
              <li className="hover:text-white transition">Features</li>
              <li className="hover:text-white transition">Pricing</li>
              <li className="hover:text-white transition">Updates</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-medium mb-6">
              Company
            </h4>
            <ul className="space-y-4 text-neutral-400">
              <li className="hover:text-white transition">About</li>
              <li className="hover:text-white transition">Careers</li>
              <li className="hover:text-white transition">Contact</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-medium mb-6">
              Connect
            </h4>

            <div className="flex gap-4">
              <a
                href="#"
                className="p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition"
              >
                <Twitter size={18} className="text-neutral-400 hover:text-white transition" />
              </a>

              <a
                href="#"
                className="p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition"
              >
                <Github size={18} className="text-neutral-400 hover:text-white transition" />
              </a>

              <a
                href="#"
                className="p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition"
              >
                <Linkedin size={18} className="text-neutral-400 hover:text-white transition" />
              </a>
            </div>

          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-neutral-500 text-sm">
          <span>© 2026 FocusFlow. All rights reserved.</span>
          <span className="mt-4 md:mt-0">
            Crafted for deep work.
          </span>
        </div>

      </div>

    </footer>
  );
};

export default Footer;
