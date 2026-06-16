import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";
import Logo from "./Logo";

interface NavbarProps {
  onOpenConsultation: () => void;
}

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "Who We Are" },
  { id: "services", label: "Services" },
  { id: "why-choose", label: "Why Us" },
  { id: "process", label: "Process" },
  { id: "portfolio", label: "Portfolio" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" }
];

export default function Navbar({ onOpenConsultation }: NavbarProps) {
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll effect to change nav layout
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Look up active section which is currently in viewport
      const scrollPosition = window.scrollY + 120;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const topOffset = el.offsetTop - 85; 
      window.scrollTo({
        top: topOffset,
        behavior: "smooth"
      });
      setActiveSection(id);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-45 transition-all duration-300 ${
          isScrolled
            ? "py-4 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900 shadow-lg shadow-black/10"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              id="brand-logo-nav"
              href="#home"
              onClick={(e) => handleNavClick(e, "home")}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <Logo variant="horizontal" className="group-hover:scale-105 transition-all duration-300" />
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 bg-zinc-900/40 p-1 rounded-full border border-zinc-800/60 shadow-sm">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    id={`nav-link-${item.id}`}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`relative px-4 py-2 text-xs font-semibold tracking-wide transition-colors rounded-full uppercase ${
                      isActive ? "text-white font-bold" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 bg-gradient-to-r from-purple-600/30 to-blue-600/20 border border-purple-500/30 rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Desktop CTA Action */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                id="header-consultation-btn"
                onClick={onOpenConsultation}
                className="px-5 py-2.5 bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md shadow-purple-900/10 hover:shadow-purple-500/20 hover:scale-[1.02] flex items-center gap-1.5 cursor-pointer"
              >
                Estimate ROI
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Mobile Menu Actuator Button */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                id="header-mobile-consultation-btn"
                onClick={onOpenConsultation}
                className="px-3.5 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 text-white text-[11px] font-bold uppercase tracking-wider rounded-lg transition-all"
              >
                Free Consultation
              </button>
              
              <button
                id="mobile-menu-hamburger"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 border border-zinc-800 rounded-lg bg-zinc-900/80 text-zinc-400 hover:text-white transition-colors"
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Sliding Glassmorphism Nav Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[76px] z-40 bg-zinc-950/95 backdrop-blur-xl border-b border-zinc-900 px-6 py-6 lg:hidden shadow-2xl"
          >
            <div className="flex flex-col gap-2.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    id={`mobile-nav-link-${item.id}`}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`flex items-center justify-between p-3 rounded-xl transition-all text-sm font-semibold tracking-wide uppercase ${
                      isActive
                        ? "bg-purple-600/10 text-purple-400 border border-purple-500/20 font-bold"
                        : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] text-zinc-600">
                      {isActive ? "ACTIVE" : ""}
                    </span>
                  </a>
                );
              })}
              
              <div className="border-t border-zinc-900 mt-4 pt-4">
                <button
                  id="mobile-menu-drawer-consultation-btn"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenConsultation();
                  }}
                  className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 animate-spin" />
                  Estimate ROI Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
