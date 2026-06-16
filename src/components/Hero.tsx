import { motion } from "motion/react";
import { ArrowDown, Flame, Sparkles, TrendingUp, Users, Target } from "lucide-react";

interface HeroProps {
  onOpenConsultation: () => void;
}

export default function Hero({ onOpenConsultation }: HeroProps) {
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      const topOffset = el.offsetTop - 85;
      window.scrollTo({ top: topOffset, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-zinc-950 bg-grid-white-5p"
    >
      {/* Background glow meshes */}
      <div className="absolute top-1/4 left-1/10 w-[40vw] h-[40vw] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-[35vw] h-[35vw] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Centered focal glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[40%] bg-grid-glow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content Column */}
          <div className="lg:col-span-7 text-left space-y-8">
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800 text-purple-300 text-xs font-mono tracking-wider font-semibold"
            >
              <Flame className="w-4 h-4 text-purple-500 animate-pulse" />
              <span>THE ULTIMATE ACQUISITION ENGINE</span>
            </motion.div>

            {/* Heading */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]"
              >
                Welcome to{" "}
                <span className="block mt-2 bg-gradient-to-r from-purple-400 via-purple-500 to-blue-400 bg-clip-text text-transparent">
                  Bilfinity
                </span>
              </motion.h1>

              {/* Subheading */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-zinc-300 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-xl"
              >
                We help businesses grow online with creative strategies, powerful marketing, and result-driven digital solutions.
              </motion.p>
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <button
                id="hero-get-started-btn"
                onClick={scrollToContact}
                className="px-8 py-4 bg-white text-zinc-950 font-bold tracking-wide rounded-xl text-sm transition-all hover:bg-zinc-200 hover:shadow-xl hover:shadow-white/5 active:scale-[0.98] flex items-center justify-center gap-2 group cursor-pointer"
              >
                Get Started
                <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </button>

              <button
                id="hero-consultation-btn"
                onClick={onOpenConsultation}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold tracking-wide rounded-xl text-sm transition-all shadow-lg shadow-purple-950/20 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-purple-200" />
                Free Consultation
              </button>
            </motion.div>

            {/* Quick Metrics Line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-zinc-900/60 max-w-md text-zinc-500"
            >
              <div>
                <p className="font-display text-white text-2xl font-bold">4.8x</p>
                <p className="text-[11px] font-mono tracking-tight uppercase">Avg ROAS Scaled</p>
              </div>
              <div>
                <p className="font-display text-white text-2xl font-bold">120M+</p>
                <p className="text-[11px] font-mono tracking-tight uppercase">Ad Impressions</p>
              </div>
              <div>
                <p className="font-display text-white text-2xl font-bold">98.3%</p>
                <p className="text-[11px] font-mono tracking-tight uppercase">Client Retention</p>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Graphics Column */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, rotate: 1 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative w-full max-w-sm sm:max-w-md mx-auto aspect-square rounded-3xl bg-zinc-900/40 border border-zinc-850 p-6 sm:p-8 backdrop-blur-md shadow-2xl shadow-purple-500/5 overflow-hidden"
            >
              {/* Outer decorative line loops */}
              <div className="absolute inset-0 border border-dotted border-purple-500/10 rounded-3xl pointer-events-none scale-95" />
              <div className="absolute inset-0 border border-double border-blue-500/5 rounded-3xl pointer-events-none scale-90" />

              <div className="h-full flex flex-col justify-between relative z-10 space-y-6">
                
                {/* Visual Widget 1: Campaign Pulse */}
                <div className="bg-zinc-950/95 border border-zinc-800/80 rounded-2xl p-4 shadow-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400">
                      <Target className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-zinc-500 text-[10px] font-mono font-bold uppercase tracking-wider">ACTIVE META ADSET</p>
                      <p className="text-white font-semibold text-sm">Targeting Conversion Lookalike</p>
                    </div>
                  </div>
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>

                {/* Visual Widget 2: Big ROI Stat Chart Mock */}
                <div className="flex-1 bg-zinc-950/70 border border-zinc-800/50 rounded-2xl p-4 shadow-lg flex flex-col justify-between overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-mono tracking-wider font-semibold text-zinc-500 uppercase">MONTHLY PIPELINE SCALE</p>
                      <h3 className="font-display text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                        +342.5%
                      </h3>
                    </div>
                    <div className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 text-[10px] font-mono font-bold flex items-center gap-0.5">
                      <TrendingUp className="w-3 h-3" /> Growth
                    </div>
                  </div>

                  {/* Curvaceous glowing SVG Line graph illustrating performance growth */}
                  <div className="h-24 w-full mt-4 relative">
                    <svg className="w-full h-full" viewBox="0 0 300 100" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="chart-glow" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#9333ea" stopOpacity="0.30" />
                          <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0,85 C30,80 60,70 90,52 C120,34 150,45 180,25 C210,5 240,15 300,5"
                        fill="none"
                        stroke="url(#chart-line-gradient)"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M0,85 C30,80 60,70 90,52 C120,34 150,45 180,25 C210,5 240,15 300,5 L300,100 L0,100 Z"
                        fill="url(#chart-glow)"
                      />
                      <linearGradient id="chart-line-gradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#9333ea" />
                        <stop offset="50%" stopColor="#d946ef" />
                        <stop offset="100%" stopColor="#3b82f6" />
                      </linearGradient>
                    </svg>

                    {/* Interactive anchor dot info */}
                    <div className="absolute top-[5px] right-[2px] w-2.5 h-2.5 bg-blue-400 rounded-full ring-4 ring-blue-500/25 animate-ping" />
                    <div className="absolute top-[5px] right-[2px] w-2.5 h-2.5 bg-blue-400 rounded-full ring-2 ring-zinc-950" />
                  </div>
                </div>

                {/* Visual Widget 3: Micro stats bento */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Lead acquisitions */}
                  <div className="bg-zinc-950/90 border border-zinc-800/80 rounded-2xl p-3.5 shadow-md flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] text-zinc-500 block">Lead Rate</span>
                      <span className="text-white text-xs font-bold font-mono">18.4% CAP</span>
                    </div>
                  </div>

                  {/* Organic search */}
                  <div className="bg-zinc-950/90 border border-zinc-800/80 rounded-2xl p-3.5 shadow-md flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] text-zinc-500 block">SEO Rank</span>
                      <span className="text-white text-xs font-bold font-mono">Top #1 Spot</span>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>

            {/* Glowing floating blur dot decorators behind graphic container */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-purple-500/15 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-500/15 rounded-full blur-2xl pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
}
