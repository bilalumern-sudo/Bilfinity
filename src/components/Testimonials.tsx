import { TESTIMONIALS } from "../data";
import { Star, Quote, ShieldCheck } from "lucide-react";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative py-24 sm:py-32 bg-zinc-950 text-zinc-100 overflow-hidden"
    >
      {/* Dynamic background mesh */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[30%] bg-blue-900/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20 animate-fade-in">
          <span className="text-xs font-mono font-bold tracking-widest text-purple-400 uppercase">
            06. TESTIMONIALS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Loved By Ambitious Brands
          </h2>
          <p className="text-zinc-400 text-base max-w-xl mx-auto">
            Read from founders, marketing executives, and tech innovators who have joined the Bilfinity digital trajectory.
          </p>
        </div>

        {/* Testimonials Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.map((testimonial) => {
            return (
              <div
                key={testimonial.id}
                className="relative group p-6 sm:p-8 rounded-3xl bg-zinc-900/30 border border-zinc-850 hover:border-zinc-800 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/5"
              >
                {/* Flowing quote emblem decoration */}
                <div className="absolute top-6 right-6 text-zinc-800 group-hover:text-purple-900/25 transition-colors">
                  <Quote className="w-8 h-8 transform rotate-180" />
                </div>

                <div className="space-y-6 relative z-10 h-full flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* Glowing Stars Rating Row */}
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, starIndex) => {
                        const isFilled = starIndex < testimonial.rating;
                        return (
                          <Star
                            key={starIndex}
                            className={`w-4 h-4 ${
                              isFilled ? "text-amber-400 fill-amber-400" : "text-zinc-700"
                            }`}
                          />
                        );
                      })}
                    </div>

                    {/* Testimony Content Text */}
                    <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-light">
                      "{testimonial.text}"
                    </p>
                  </div>

                  {/* Client Bio Footer */}
                  <div className="pt-6 border-t border-zinc-900 flex items-center gap-4 mt-6">
                    {/* Avatar Thumbnail */}
                    <div className="w-11 h-11 rounded-full overflow-hidden bg-zinc-800 border border-zinc-750 flex-shrink-0">
                      <img
                        src={`https://picsum.photos/seed/${testimonial.avatarSeed}/120/120`}
                        alt={testimonial.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Bio metadata */}
                    <div className="overflow-hidden">
                      <h4 className="font-display text-sm font-bold text-white truncate flex items-center gap-1">
                        {testimonial.name}
                        <ShieldCheck className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                      </h4>
                      <p className="text-[11px] text-purple-400 font-mono truncate">
                        {testimonial.role}
                      </p>
                      <p className="text-[10px] text-zinc-500 truncate font-mono uppercase">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Visual Callout statistics */}
        <div className="mt-16 bg-gradient-to-r from-purple-900/10 via-zinc-900/30 to-blue-900/10 rounded-2xl border border-zinc-850 p-6 sm:p-8 flex flex-col sm:flex-row justify-around items-center gap-6 text-center max-w-4xl mx-auto">
          <div className="space-y-1">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">100%</h3>
            <p className="text-zinc-500 text-xs font-mono uppercase">Campaign Transparent SLA</p>
          </div>
          <div className="w-px h-8 bg-zinc-800 hidden sm:block" />
          <div className="space-y-1">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-purple-400">4.8 / 5</h3>
            <p className="text-zinc-500 text-xs font-mono uppercase">Cooperative Business Satisfaction</p>
          </div>
          <div className="w-px h-8 bg-zinc-800 hidden sm:block" />
          <div className="space-y-1">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-blue-400">100’s</h3>
            <p className="text-zinc-500 text-xs font-mono uppercase">Of Customer Leads Generated</p>
          </div>
        </div>

      </div>
    </section>
  );
}
