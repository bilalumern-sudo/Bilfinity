import React from "react";
import { Sparkles, Instagram, Facebook, Linkedin, Youtube, ArrowUp } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const topOffset = el.offsetTop - 85;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 text-zinc-400 font-sans py-16 relative overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top footer row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-zinc-900">
          
          {/* Logo Brand space */}
          <div className="md:col-span-5 space-y-6">
            <a
              id="footer-logo-brand"
              href="#home"
              onClick={(e) => handleLinkClick(e, "home")}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <Logo variant="horizontal" className="group-hover:scale-105 transition-all duration-300" />
            </a>

            <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
              We engineer premium digital experiences, result-driven advertising funnels, and corporate branding designs custom-optimized to scale customer acquisition.
            </p>

            {/* Social media listings */}
            <div className="flex items-center gap-4">
              {[
                { name: "Instagram", url: "https://instagram.com", icon: Instagram, color: "hover:text-pink-500 hover:bg-pink-500/10 hover:border-pink-500/30" },
                { name: "Facebook", url: "https://facebook.com", icon: Facebook, color: "hover:text-blue-500 hover:bg-blue-500/10 hover:border-blue-500/30" },
                { name: "LinkedIn", url: "https://linkedin.com", icon: Linkedin, color: "hover:text-blue-400 hover:bg-blue-400/10 hover:border-blue-400/30" },
                { name: "YouTube", url: "https://youtube.com", icon: Youtube, color: "hover:text-red-500 hover:bg-red-500/10 hover:border-red-500/30" }
              ].map((social) => {
                const IconComp = social.icon;
                return (
                  <a
                    key={social.name}
                    id={`footer-social-${social.name.toLowerCase()}`}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit Bilfinity on ${social.name}`}
                    className={`w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-850 flex items-center justify-center text-zinc-500 transition-all duration-300 ${social.color}`}
                  >
                    <IconComp className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links list */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display text-sm font-bold text-white tracking-widest uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {[
                { id: "home", label: "Home" },
                { id: "about", label: "About Us" },
                { id: "services", label: "Services" },
                { id: "portfolio", label: "Portfolio" },
                { id: "contact", label: "Contact" }
              ].map((link) => (
                <li key={link.id}>
                  <a
                    id={`footer-link-${link.id}`}
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details box */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display text-sm font-bold text-white tracking-widest uppercase">
              Newsletter
            </h4>
            <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
              Join 5,000+ business owners reading our weekly 3-minute marketing growth briefing.
            </p>
            
            <form
              id="footer-email-form"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for subscribing! Weekly reports are incoming.");
              }}
              className="flex items-center gap-2 p-1 bg-zinc-900 border border-zinc-800 rounded-xl max-w-sm"
            >
              <input
                type="email"
                required
                placeholder="your@email.com"
                className="bg-transparent px-3 py-2 text-xs text-white placeholder-zinc-650 focus:outline-none flex-1 font-sans"
              />
              <button
                type="submit"
                id="footer-subscribe-btn"
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-[10px] uppercase font-bold tracking-wider rounded-lg transition-all hover:opacity-90 cursor-pointer"
              >
                Join
              </button>
            </form>
          </div>

        </div>

        {/* Subfooter row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-zinc-500 font-mono">
          <p>© {new Date().getFullYear()} Bilfinity Agency. All Rights Reserved.</p>
          
          <div className="flex items-center gap-6">
            <a href="#home" onClick={(e) => handleLinkClick(e, "home")} className="hover:text-zinc-300">Privacy Policy</a>
            <span>•</span>
            <a href="#home" onClick={(e) => handleLinkClick(e, "home")} className="hover:text-zinc-300">Terms of Service</a>
          </div>

          <button
            id="go-top-scroll-btn"
            onClick={handleScrollTop}
            className="p-2.5 rounded-xl border border-zinc-900 bg-zinc-900/50 hover:bg-zinc-900 hover:text-white transition-all group flex items-center justify-center cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4 transform group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
