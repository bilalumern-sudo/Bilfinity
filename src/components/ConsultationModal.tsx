import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, Calendar, CheckCircle, Clock } from "lucide-react";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "marketing",
    timeframe: "immediate",
    notes: ""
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
      // Reset form
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        service: "marketing",
        timeframe: "immediate",
        notes: ""
      });
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-zinc-950 border border-zinc-800 text-zinc-100 shadow-2xl z-10"
          >
            {/* Background glowing gradients */}
            <div className="absolute top-0 left-1/4 -translate-y-1/2 w-72 h-72 bg-purple-600/10 blur-[80px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 translate-y-1/2 w-72 h-72 bg-blue-600/10 blur-[80px] rounded-full pointer-events-none" />

            <div className="p-6 sm:p-8">
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800 relative z-10">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold bg-gradient-to-r from-white via-purple-200 to-blue-400 bg-clip-text text-transparent">
                    Book Free Consultation
                  </h3>
                  <p className="text-zinc-400 text-xs mt-1">
                    Get custom digital solutions to scale your brand.
                  </p>
                </div>
                <button
                  id="close-modal-btn"
                  onClick={onClose}
                  className="p-1.5 rounded-lg border border-zinc-800 hover:border-zinc-700 bg-zinc-900/50 hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Success Screen */}
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 px-2 text-center"
                >
                  <div className="inline-flex items-center justify-center p-3 rounded-full bg-purple-500/10 text-purple-400 mb-4 border border-purple-500/20">
                    <CheckCircle className="w-12 h-12" />
                  </div>
                  <h4 className="font-display text-lg sm:text-xl font-bold text-white mb-2">
                    Request Received successfully!
                  </h4>
                  <p className="text-zinc-400 text-sm max-w-sm mx-auto mb-6">
                    Thank you. We have set aside slot allocations for your website analysis. One of our digital architects will email you in under 4 hours.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-xs text-zinc-500 border-t border-zinc-900 pt-6">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-purple-500" /> Response: {"<"} 4 Hours
                    </div>
                    <div className="hidden sm:block text-zinc-700">•</div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-blue-500" /> Availability: Mon - Fri
                    </div>
                  </div>
                  <button
                    id="success-close-btn"
                    onClick={() => {
                      setIsSuccess(false);
                      onClose();
                    }}
                    className="mt-8 px-6 py-2.5 w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-medium rounded-xl text-sm transition-all focus:ring-2 focus:ring-purple-500"
                  >
                    Back to Bilfinity
                  </button>
                </motion.div>
              ) : (
                /* Form Screen */
                <form onSubmit={handleSubmit} className="mt-6 space-y-4 relative z-10">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="modal-name" className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="modal-name"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="modal-email" className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        id="modal-email"
                        required
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="modal-company" className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Company Name
                      </label>
                      <input
                        type="text"
                        id="modal-company"
                        placeholder="Acme Corp"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-3 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="modal-phone" className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="modal-phone"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="modal-service" className="block text-xs font-medium text-zinc-400 mb-1.5">
                      Interested Service *
                    </label>
                    <select
                      id="modal-service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-3 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    >
                      <option value="marketing">Digital Marketing Campaign</option>
                      <option value="fb-ig">Instagram & Facebook Management</option>
                      <option value="google-meta">Google & Meta Ads</option>
                      <option value="seo">SEO Optimization</option>
                      <option value="branding">Complete Corporate Branding</option>
                      <option value="video">Cinematic Video & Reels</option>
                      <option value="web">Business Website or E-Commerce</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="modal-timeframe" className="block text-xs font-medium text-zinc-400 mb-1.5">
                      Target Project Launch
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: "immediate", label: "Immediate" },
                        { id: "1month", label: "1 Month" },
                        { id: "future", label: "Researching" }
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          id={`timeframe-btn-${item.id}`}
                          onClick={() => setFormData({ ...formData, timeframe: item.id })}
                          className={`py-1.5 text-xs font-medium rounded-lg border transition-all ${
                            formData.timeframe === item.id
                              ? "bg-purple-600/20 border-purple-500 text-purple-300 shadow-sm"
                              : "bg-zinc-900/50 border-zinc-850 hover:border-zinc-800 text-zinc-400"
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="modal-notes" className="block text-xs font-medium text-zinc-400 mb-1.5">
                      Add a Brief Note
                    </label>
                    <textarea
                      id="modal-notes"
                      rows={3}
                      placeholder="Tell us about your business goals..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-3 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    id="submit-modal-btn"
                    disabled={isSubmitting}
                    className="mt-2 w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 disabled:opacity-55 disabled:hover:from-purple-600 disabled:hover:to-blue-600 text-white font-semibold rounded-xl text-sm transition-all focus:ring-2 focus:ring-purple-500 flex items-center justify-center gap-2 shadow-lg shadow-purple-900/10 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin" />
                        Analyzing Requirements...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Schedule Consultation Block
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
