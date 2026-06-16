import { motion } from "motion/react";
import { Sparkles, HelpCircle, Target, TrendingUp, Cpu } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 overflow-hidden bg-zinc-950 text-zinc-100"
    >
      {/* Decorative gradients */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-[20%] left-0 w-80 h-80 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Premium Digital Styling Branding Frame */}
          <div className="lg:col-span-5 relative order-last lg:order-first">
            {/* Visual Frame */}
            <div className="relative aspect-square max-w-sm sm:max-w-md mx-auto borer border-zinc-800 rounded-3xl p-6 bg-gradient-to-br from-zinc-900 to-zinc-950 shadow-xl overflow-hidden group">
              {/* Internal ambient flare */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-purple-500/10 to-transparent blur-xl transition-all group-hover:scale-125" />
              
              <div className="h-full flex flex-col justify-between relative z-10">
                <div className="flex items-center justify-between">
                  <div className="h-2.5 w-2.5 rounded-full bg-purple-500" />
                  <span className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase">AUDIENCE MATCH</span>
                </div>

                {/* Conceptual vector graphic styling target audience overlaps */}
                <div className="my-auto flex items-center justify-center relative">
                  {/* Outer circle */}
                  <div className="w-56 h-56 rounded-full border border-zinc-800/80 flex items-center justify-center relative">
                    <div className="absolute top-2 left-2 text-purple-500/20"><Sparkles className="w-6 h-6" /></div>
                    
                    {/* Middle overlapping circle */}
                    <div className="w-40 h-40 rounded-full border border-dashed border-zinc-700/60 flex items-center justify-center relative bg-zinc-900/10">
                      
                      {/* Inner target node */}
                      <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-purple-600/10 to-blue-600/10 border border-purple-500/30 flex flex-col items-center justify-center text-center">
                        <Target className="w-7 h-7 text-purple-400 mb-1" />
                        <span className="text-[9px] font-mono font-bold text-zinc-400">RIGHT AUDIENCE</span>
                      </div>

                    </div>
                  </div>

                  {/* Tiny floating overlap labels */}
                  <div className="absolute -top-4 -right-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-lg text-[10px] font-mono text-zinc-400 shadow-lg select-none">
                    Creativity
                  </div>
                  <div className="absolute -bottom-2 -left-6 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-lg text-[10px] font-mono text-zinc-400 shadow-lg select-none">
                    Technology
                  </div>
                </div>

                <div className="text-zinc-400 text-xs text-center border-t border-zinc-900 pt-4 font-mono select-none">
                  INTELLIGENT BRAND MATCHING SYSTEM
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Copywriting and Highlights */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold tracking-widest text-purple-400 uppercase">
                01. WHO WE ARE
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Engineering Digital Dominance
              </h2>
            </div>

            <div className="space-y-6">
              <p className="text-zinc-300 text-base sm:text-lg leading-relaxed font-normal">
                Bilfinity is a digital marketing agency focused on helping businesses build a strong online presence. We combine creativity, technology, and marketing strategies to connect brands with their right audience.
              </p>

              {/* Outstanding Highlight phrase container */}
              <div className="bg-gradient-to-r from-purple-900/15 via-blue-900/10 to-transparent p-6 rounded-2xl border-l-[3px] border-purple-500">
                <p className="font-display text-white text-lg sm:text-xl font-bold tracking-tight">
                  "More visibility. More customers. More growth."
                </p>
                <span className="text-[10px] font-mono text-zinc-500 tracking-wider block mt-1 uppercase">
                  Our core optimization triad
                </span>
              </div>
            </div>

            {/* Triad Column breakdown representing core strengths */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-zinc-900">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-purple-400 font-bold">
                  <Sparkles className="w-4 h-4" />
                  <h4 className="text-sm font-semibold tracking-wide uppercase text-white">Creativity</h4>
                </div>
                <p className="text-zinc-400 text-xs leading-relaxed">
                  Beautiful, eye-catching visual styling that makes consumers pause their daily scroll feed.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-blue-400 font-bold">
                  <Cpu className="w-4 h-4" />
                  <h4 className="text-sm font-semibold tracking-wide uppercase text-white">Technology</h4>
                </div>
                <p className="text-zinc-400 text-xs leading-relaxed">
                  Fast performance, programmatic advertising setups, tracking code, and analytics pipelines.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <TrendingUp className="w-4 h-4" />
                  <h4 className="text-sm font-semibold tracking-wide uppercase text-white">Strategy</h4>
                </div>
                <p className="text-zinc-400 text-xs leading-relaxed">
                  Result-driven blueprints mapped exactly to consumer lifecycle values and acquisition limits.
                </p>
              </div>
            </div>
            
          </div>
          
        </div>
      </div>
    </section>
  );
}
