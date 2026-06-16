import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SERVICE_CATEGORIES } from "../data";
import { ArrowRight, Sparkles } from "lucide-react";
import * as LucideIcons from "lucide-react";

// Robust typed map of specified icons for flawless dynamic rendering
const ICON_MAP: Record<string, React.ComponentType<any>> = {
  Share2: LucideIcons.Share2,
  MessageSquare: LucideIcons.MessageSquare,
  Search: LucideIcons.Search,
  Target: LucideIcons.Target,
  TrendingUp: LucideIcons.TrendingUp,
  FileText: LucideIcons.FileText,
  Users: LucideIcons.Users,
  Cpu: LucideIcons.Cpu,
  Sparkles: LucideIcons.Sparkles,
  Image: LucideIcons.Image,
  Video: LucideIcons.Video,
  Tv: LucideIcons.Tv,
  Laptop: LucideIcons.Laptop,
  Layers: LucideIcons.Layers,
  ShieldCheck: LucideIcons.ShieldCheck,
  ShoppingBag: LucideIcons.ShoppingBag
};

interface ServicesProps {
  onOpenConsultationWithService: (serviceId: string) => void;
}

export default function Services({ onOpenConsultationWithService }: ServicesProps) {
  const [activeCategoryId, setActiveCategoryId] = useState("marketing");

  const currentCategory = SERVICE_CATEGORIES.find(
    (cat) => cat.id === activeCategoryId
  ) || SERVICE_CATEGORIES[0];

  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 bg-zinc-950 text-zinc-100 overflow-hidden"
    >
      {/* Background radial gradient mesh to highlight services */}
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[70%] h-[35%] bg-purple-900/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-purple-400 uppercase">
            02. SERVICES
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            High-Performance Digital Solutions
          </h2>
          <p className="text-zinc-400 text-base max-w-2xl mx-auto">
            We deliver result-oriented digital structures custom-tailored to skyrocket your customer pipeline and maximize profit yield.
          </p>
        </div>

        {/* Categories Tab Selector with motion background */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 p-1.5 rounded-2xl bg-zinc-900/40 border border-zinc-850 max-w-2xl mx-auto mb-16">
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = activeCategoryId === category.id;
            return (
              <button
                key={category.id}
                id={`service-tab-${category.id}`}
                onClick={() => setActiveCategoryId(category.id)}
                className={`relative w-full sm:w-auto px-6 py-3 text-xs sm:text-sm font-semibold tracking-wide uppercase rounded-xl transition-colors duration-300 cursor-pointer ${
                  isActive ? "text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="services-active-tab"
                    className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {category.id === "marketing" && <LucideIcons.TrendingUp className="w-4 h-4" />}
                  {category.id === "creative" && <LucideIcons.Sparkles className="w-4 h-4" />}
                  {category.id === "web" && <LucideIcons.Laptop className="w-4 h-4" />}
                  {category.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Short category description label */}
        <div className="text-center max-w-xl mx-auto -mt-6 mb-12">
          <p className="text-sm text-zinc-500 italic">
            {currentCategory.description}
          </p>
        </div>

        {/* Services Grid layout */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {currentCategory.services.map((service, index) => {
              const IconComp = ICON_MAP[service.iconName] || LucideIcons.HelpCircle;
              return (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group relative flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-zinc-900/30 border border-zinc-850 hover:border-zinc-800 backdrop-blur-md transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/5 hover:-translate-y-1 overflow-hidden"
                >
                  {/* Subtle card glow overlay */}
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-600/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                  <div className="space-y-6">
                    {/* Icon container */}
                    <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-purple-400 group-hover:bg-gradient-to-tr group-hover:from-purple-600 group-hover:to-blue-600 group-hover:text-white transition-all duration-300 group-hover:shadow-md group-hover:shadow-purple-500/25">
                      <IconComp className="w-6 h-6" />
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
                        {service.title}
                      </h3>
                      <p className="text-zinc-400 text-sm leading-relaxed font-light">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Card footer trigger link */}
                  <div className="pt-6 mt-6 border-t border-zinc-900 flex items-center justify-between text-zinc-500 group-hover:text-purple-400 transition-colors">
                    <button
                      id={`service-card-btn-${service.id}`}
                      onClick={() => onOpenConsultationWithService(service.title)}
                      className="text-xs font-mono font-bold tracking-wider uppercase flex items-center gap-1 hover:underline cursor-pointer"
                    >
                      Book Free consultation
                      <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform" />
                    </button>
                    <span className="text-[10px] font-mono text-zinc-700">0{index + 1}</span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
