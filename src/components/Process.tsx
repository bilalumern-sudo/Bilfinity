import { PROCESS_STEPS } from "../data";
import { Sparkles, Route, Info } from "lucide-react";

export default function Process() {
  return (
    <section
      id="process"
      className="relative py-24 sm:py-32 bg-zinc-950 text-zinc-100 overflow-hidden"
    >
      {/* Grid lines and background blur elements */}
      <div className="absolute top-[30%] left-0 w-72 h-72 bg-gradient-to-tr from-purple-500/5 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-[20%] right-0 w-80 h-80 bg-gradient-to-bl from-blue-500/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span className="text-xs font-mono font-bold tracking-widest text-purple-400 uppercase">
            04. THE WORKFLOW
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Our 4-Step Strategic Engine
          </h2>
          <p className="text-zinc-400 text-base max-w-xl mx-auto">
            A battle-tested workflow architected from the ground up for repeatable organic scale and precision paid targeting.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative">
          {/* Connecting Line (Desktop Only horizontally across step nodes) */}
          <div className="hidden lg:block absolute top-[98px] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-purple-600/30 via-pink-500/20 to-blue-600/30 -z-10" />

          {/* Steps Loop */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {PROCESS_STEPS.map((step, index) => {
              return (
                <div
                  key={step.stepNumber}
                  className="relative group flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 bg-zinc-900/10 p-6 sm:p-8 rounded-3xl border border-zinc-850 hover:border-zinc-800 hover:bg-zinc-900/30 transition-all duration-300"
                >
                  {/* Step tag above */}
                  <span className="text-[10px] font-mono tracking-widest text-purple-400 font-bold block bg-purple-500/5 border border-purple-500/20 px-3.5 py-1.5 rounded-full select-none">
                    {step.tagline}
                  </span>

                  {/* Step Node Circle (Interactive Glow Center) */}
                  <div className="relative">
                    {/* Ring glow background */}
                    <div className="absolute inset-x-1/2 -translate-x-1/2 inset-y-1/2 -translate-y-1/2 w-16 h-16 bg-gradient-to-tr from-purple-600 to-blue-500 rounded-full blur-md opacity-25 group-hover:scale-125 group-hover:opacity-60 transition-all duration-500" />
                    
                    {/* Main node ring */}
                    <div className="w-14 h-14 rounded-full bg-zinc-950 border-2 border-zinc-800 flex items-center justify-center font-display text-base font-black text-white relative z-10 transition-colors group-hover:border-purple-400">
                      0{step.stepNumber}
                    </div>
                  </div>

                  {/* Copy content details */}
                  <div className="space-y-3">
                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-white group-hover:text-purple-300 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed font-light">
                      {step.description}
                    </p>
                  </div>

                  {/* Desktop connector hint decorators */}
                  {index < 3 && (
                    <div className="hidden lg:block absolute -right-4 top-[92px] text-zinc-800 font-bold font-mono">
                      →
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Informative Footer callout strictly respecting styling */}
        <div className="mt-16 bg-zinc-900/20 border border-zinc-850 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 max-w-xl mx-auto text-zinc-500 text-xs">
          <Info className="w-5 h-5 text-purple-400 flex-shrink-0" />
          <p className="leading-relaxed">
            Our workflows are paired with standard weekly optimization cycles and real-time dashboard audit logs. You have complete visibility at each stage of the funnel.
          </p>
        </div>

      </div>
    </section>
  );
}
