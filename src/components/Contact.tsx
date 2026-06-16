import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Send, CheckCircle, Clock } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "marketing",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate premium agency contact request submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Reset form fields
      setFormData({
        name: "",
        phone: "",
        email: "",
        service: "marketing",
        message: ""
      });
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-zinc-950 text-zinc-100 overflow-hidden"
    >
      {/* Background flare circles */}
      <div className="absolute top-1/4 right-[5%] w-[35vw] h-[35vw] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-[5%] w-[30vw] h-[30vw] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main split grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start">
          
          {/* Left Column: Title and agency information */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold tracking-widest text-purple-400 uppercase">
                07. CONTACT US
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Ready to Grow Your Business?
              </h2>
              <p className="text-zinc-300 text-base sm:text-lg">
                Let’s build your digital success together.
              </p>
            </div>

            {/* Contact details list */}
            <div className="space-y-6 pt-4 border-t border-zinc-900">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-850 flex items-center justify-center text-purple-400 group-hover:bg-purple-500/10 group-hover:text-purple-300 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-semibold">DIRECT TELEPHONY</p>
                  <a
                    id="contact-phone-link"
                    href="tel:+18885945544"
                    className="text-white font-medium hover:text-purple-400 transition-colors text-sm sm:text-base"
                  >
                    +1 (888) 594-5544
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-850 flex items-center justify-center text-blue-400 group-hover:bg-blue-500/10 group-hover:text-blue-300 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-semibold">ELECTRONIC CORRESPONDENCE</p>
                  <a
                    id="contact-email-link"
                    href="mailto:hello@bilfinity.com"
                    className="text-white font-medium hover:text-blue-400 transition-colors text-sm sm:text-base"
                  >
                    hello@bilfinity.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-850 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/10 group-hover:text-emerald-300 transition-colors">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-semibold">HEADQUARTERS LOCATION</p>
                  <p className="text-white font-medium text-sm sm:text-base">
                    742 Evergreen Hills, Tech Capital CA, USA
                  </p>
                </div>
              </div>
            </div>

            {/* Trust box panel */}
            <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-850 flex items-center gap-4 text-xs font-mono text-zinc-500">
              <Clock className="w-5 h-5 text-purple-400 flex-shrink-0" />
              <p>
                Direct consultation requests bypass account management pipelines, routing queries to a senior strategist block. Correct SLA responses are delivered within 4 office hours.
              </p>
            </div>
          </div>

          {/* Right Column: Modern Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 rounded-3xl bg-zinc-900/30 border border-zinc-850 backdrop-blur-md relative overflow-hidden">
              {/* Internal subtle glow */}
              <div className="absolute top-0 right-0 w-36 h-36 bg-purple-500/5 rounded-full blur-[80px]" />

              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-10"
                  >
                    <div className="inline-flex items-center justify-center p-3.5 rounded-full bg-emerald-500/10 text-emerald-400 mb-6 border border-emerald-500/20">
                      <CheckCircle className="w-12 h-12" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white mb-3">
                      Digital Funnel Handshaked!
                    </h3>
                    <p className="text-zinc-400 text-sm max-w-md mx-auto leading-relaxed mb-8">
                      Thank you for submitting your details. Our strategy planners have already cataloged your website profile. Expect an absolute optimization report in your mailbox in under 4 hours.
                    </p>
                    <button
                      id="reset-form-success-btn"
                      onClick={() => setIsSuccess(false)}
                      className="px-6 py-2.5 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white transition-all text-xs font-mono font-bold uppercase tracking-wider rounded-xl cursor-pointer"
                    >
                      Fill Another Form
                    </button>
                  </motion.div>
                ) : (
                  <form
                    key="form"
                    id="contact-business-form"
                    onSubmit={handleSubmit}
                    className="space-y-6 relative z-10"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-400 mb-2 uppercase tracking-wide">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          id="contact-name"
                          required
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 text-sm bg-zinc-950 border border-zinc-805 rounded-xl text-white placeholder-zinc-700 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-sans"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-phone" className="block text-xs font-medium text-zinc-400 mb-2 uppercase tracking-wide">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="contact-phone"
                          required
                          placeholder="+1 (555) 123-4567"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 text-sm bg-zinc-950 border border-zinc-805 rounded-xl text-white placeholder-zinc-700 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-sans"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-400 mb-2 uppercase tracking-wide">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        required
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 text-sm bg-zinc-950 border border-zinc-805 rounded-xl text-white placeholder-zinc-700 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-sans"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-service" className="block text-xs font-medium text-zinc-400 mb-2 uppercase tracking-wide">
                        Service Required *
                      </label>
                      <select
                        id="contact-service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3 text-sm bg-zinc-950 border border-zinc-805 rounded-xl text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-sans"
                      >
                        <option value="marketing">Digital Marketing Campaign</option>
                        <option value="fb-ig">Instagram & Facebook Management</option>
                        <option value="google-meta">Google & Meta Ads Optimization</option>
                        <option value="seo">SEO Search Engine Rank Scaling</option>
                        <option value="branding">Complete Graphic Branding Suite</option>
                        <option value="video">Cinematic Video & Reels Production</option>
                        <option value="web">Business Website Setup</option>
                        <option value="ecommerce">Headless E-Commerce System</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-400 mb-2 uppercase tracking-wide">
                        Your Message *
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        placeholder="Detail your digital acquisition bottlenecks or growth targets..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 text-sm bg-zinc-950 border border-zinc-805 rounded-xl text-white placeholder-zinc-700 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none font-sans"
                      />
                    </div>

                    <button
                      type="submit"
                      id="contact-submit-btn"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 hover:from-purple-500 hover:to-blue-500 disabled:opacity-55 disabled:hover:from-purple-600 disabled:hover:to-blue-600 text-white font-bold rounded-xl text-sm transition-all focus:ring-2 focus:ring-purple-500 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-purple-900/10"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin" />
                          Scheduling Digital Blueprint...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Launch Call Strategy Block
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
