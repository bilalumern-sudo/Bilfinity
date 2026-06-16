import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PORTFOLIO_ITEMS } from "../data";
import { ArrowUpRight, Grid, LayoutGrid, Target, Sparkles, Laptop } from "lucide-react";

type CategoryFilter = "all" | "marketing" | "branding" | "web";

export default function Portfolio() {
  const [filter, setFilter] = useState<CategoryFilter>("all");

  const filteredItems = filter === "all"
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(item => item.category === filter);

  return (
    <section
      id="portfolio"
      className="relative py-24 sm:py-32 bg-zinc-950 text-zinc-100 overflow-hidden"
    >
      {/* Decorative ambient flares */}
      <div className="absolute top-[20%] right-0 w-[40vw] h-[40vw] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[60%] left-0 w-[35vw] h-[35vw] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-purple-400 uppercase">
            05. SELECTED WORK
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Our Digital Innovations
          </h2>
          <p className="text-zinc-400 text-base max-w-xl mx-auto">
            A curated showcase of dynamic ad campaigns, responsive client portals, and bespoke creative brands built to perform.
          </p>
        </div>

        {/* Gallery Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { id: "all", label: "All Cases", icon: LayoutGrid },
            { id: "marketing", label: "Ad Campaigns", icon: Target },
            { id: "branding", label: "Branding & Social", icon: Sparkles },
            { id: "web", label: "Web Solutions", icon: Laptop }
          ].map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                id={`portfolio-filter-btn-${tab.id}`}
                onClick={() => setFilter(tab.id as CategoryFilter)}
                className={`px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer border ${
                  isActive
                    ? "bg-white text-zinc-950 border-white font-bold"
                    : "bg-zinc-900/40 border-zinc-850 hover:border-zinc-800 text-zinc-400 hover:text-white"
                }`}
              >
                {(() => {
                  const Icon = tab.icon;
                  return <Icon className="w-3.5 h-3.5" />;
                })()}
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid Gallery with AnimatePresence & layout */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative aspect-[4/3] rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-850 hover:border-zinc-700 shadow-xl"
              >
                {/* Product Image and overlay */}
                <img
                  src={project.imageSrc}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Constant Subtle Category Identifier Tag */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-white bg-zinc-950/90 border border-zinc-800 px-3 py-1 rounded-full backdrop-blur-md">
                    {project.categoryLabel}
                  </span>
                </div>

                {/* Interactive Dynamic Hover Content Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 sm:p-8 z-10 backdrop-blur-[2px]">
                  
                  {/* Sliding container content */}
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 space-y-3.5">
                    
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white flex items-center justify-between">
                      {project.title}
                      <div className="p-1.5 bg-purple-600 rounded-full text-white transform scale-90 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </h3>
                    
                    <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-light">
                      {project.description}
                    </p>

                    {/* Metric placeholder badge */}
                    <div className="flex gap-2 text-[10px] font-mono text-purple-400 font-bold uppercase tracking-widest pt-1 border-t border-zinc-900">
                      <span>✓ BILFINITY APPROVED CASE</span>
                    </div>

                  </div>
                </div>

                {/* Dark Vignette border shadow */}
                <div className="absolute inset-0 border border-white/5 rounded-3xl pointer-events-none z-20" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Interactive Case Work Call-out Grid (Beautiful Client Logos or Brand Badges Section) */}
        <div className="mt-24 pt-16 border-t border-zinc-900/80">
          <p className="text-center text-[10px] font-mono text-zinc-500 tracking-widest uppercase mb-10 font-bold">
            TRUSTED BY DISRUPTIVE COMPANIES WORLDWIDE
          </p>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 items-center justify-items-center opacity-40 hover:opacity-60 transition-opacity duration-300">
            {/* Logo placeholder 1 */}
            <div className="flex items-center gap-1.5 filter grayscale select-none">
              <span className="font-display text-lg font-black tracking-widest text-zinc-300">NOVUS</span>
              <div className="h-2 w-2 rounded-full bg-purple-500" />
            </div>

            {/* Logo placeholder 2 */}
            <div className="flex items-center gap-1 select-none">
              <span className="font-display text-lg font-bold tracking-tight text-white">ELYSIAN</span>
              <span className="text-[9px] font-mono font-bold border border-zinc-700 px-1 text-zinc-400">LUXE</span>
            </div>

            {/* Logo placeholder 3 */}
            <div className="flex items-center gap-1 filter grayscale select-none">
              <span className="font-sans text-xl font-black italic tracking-tighter text-purple-400">PULSE</span>
              <span className="text-xs text-zinc-300">TECH</span>
            </div>

            {/* Logo placeholder 4 */}
            <div className="flex items-center gap-1.5 filter grayscale select-none">
              <span className="font-display text-lg font-extrabold tracking-wide text-zinc-300">ZETA</span>
              <span className="text-purple-400 font-mono text-sm font-light">STREAM</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
