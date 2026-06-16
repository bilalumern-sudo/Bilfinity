import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FEATURES } from "../data";
import { ShieldCheck, Target, ArrowRight, Zap, CheckCircle2, MessageSquareCode, Award } from "lucide-react";

const ICON_MAP: Record<number, React.ComponentType<any>> = {
  0: ShieldCheck, // Creative & Strategic Approach
  1: Target,      // Customized Marketing Plans
  2: Zap,         // Focus on Business Growth
  3: MessageSquareCode, // Transparent Communication
  4: Award        // Latest Digital Trends & Tools
};

export default function WhyChoose() {
  const [selectedFeatureIndex, setSelectedFeatureIndex] = useState(0);

  const activeFeature = FEATURES[selectedFeatureIndex];

  return (
    <section
      id="why-choose"
      className="relative py-24 sm:py-32 bg-zinc-950 text-zinc-100 overflow-hidden"
    >
      {/* Decorative ambient graphics */}
      <div className="absolute top-[20%] right-0 w-[45vw] h-[45vw] bg-purple-600/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-0 w-[40vw] h-[40vw] bg-blue-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span className="text-xs font-mono font-bold tracking-widest text-purple-400 uppercase">
            03. WHY CHOOSE BILFINITY
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Designed for Outsized Scale
          </h2>
          <p className="text-zinc-400 text-base max-w-xl mx-auto">
            We operate at the convergence of creative aesthetics and performance marketing to dominate commercial search spaces.
          </p>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Feature card listing */}
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-6">
              CLICK CARDS TO INSPECT CORE METHODOLOGY:
            </p>
            {FEATURES.map((feature, index) => {
              const itemIcon = ICON_MAP[index] || ShieldCheck;
              const isSelected = selectedFeatureIndex === index;
              return (
                <button
                  key={feature.id}
                  id={`why-choose-btn-${index}`}
                  onClick={() => setSelectedFeatureIndex(index)}
                  className={`w-full text-left p-5 sm:p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden flex gap-4 items-start cursor-pointer ${
                    isSelected
                      ? "bg-zinc-900/60 border-purple-500/50 shadow-lg shadow-purple-500/5"
                      : "bg-zinc-900/10 border-zinc-850 hover:border-zinc-800 hover:bg-zinc-900/30"
                  }`}
                >
                  <div
                    className={`p-3 rounded-xl border transition-colors duration-300 ${
                      isSelected
                        ? "bg-purple-600/15 border-purple-400/30 text-purple-400"
                        : "bg-zinc-950 border-zinc-850 text-zinc-500"
                    }`}
                  >
                    {(() => {
                      const IconComp = itemIcon;
                      return <IconComp className="w-5 h-5" />;
                    })()}
                  </div>

                  <div className="space-y-1.5 flex-1 pr-4">
                    <h4
                      className={`font-display text-sm sm:text-base font-bold transition-colors ${
                        isSelected ? "text-white" : "text-zinc-300"
                      }`}
                    >
                      {feature.title}
                    </h4>
                    <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-light line-clamp-2">
                      {feature.description}
                    </p>
                  </div>

                  {/* Indicator hover arrow */}
                  <ArrowRight
                    className={`w-4 h-4 text-purple-400 self-center transition-all ${
                      isSelected ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-3"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed Animated Sandbox with detailed explanation and custom branding illustration */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFeature?.id}
                initial={{ opacity: 0, scale: 0.98, x: 15 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.98, x: -15 }}
                transition={{ duration: 0.4 }}
                className="p-8 sm:p-10 border border-zinc-800 rounded-3xl bg-zinc-900/40 relative overflow-hidden backdrop-blur-md"
              >
                {/* Glowing gradients based on index to spice up visual look */}
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-purple-500/10 rounded-full blur-[80px]" />
                <div className="absolute top-0 left-0 w-36 h-36 bg-blue-500/5 rounded-full blur-[80px]" />

                <div className="space-y-8 relative z-10">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold px-3 py-1 bg-purple-600/10 border border-purple-500/20 text-purple-400 rounded-full select-none">
                      FOCUS METHODOLOGY
                    </span>
                    <span className="text-zinc-650 font-mono text-[11px]">0{selectedFeatureIndex + 1} / 05</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {activeFeature?.title}
                  </h3>

                  <div className="space-y-4 border-l-2 border-purple-500/40 pl-5 text-zinc-300 text-sm leading-relaxed">
                    <p className="font-medium text-pink-300/90">{activeFeature?.description}</p>
                    <p className="text-zinc-400 font-light">{activeFeature?.details}</p>
                  </div>

                  {/* Verification elements representing professional standard */}
                  <div className="pt-6 border-t border-zinc-800 space-y-3 font-mono">
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold">BILFINITY VALUE PROPOSITION VALIDATION:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-zinc-400">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span>SLA Guaranteed Outcomes</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-purple-400" />
                        <span>Daily Telemetry Sync</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-400" />
                        <span>Highly Scalable Pipelines</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span>Zero Contract Lockups</span>
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
