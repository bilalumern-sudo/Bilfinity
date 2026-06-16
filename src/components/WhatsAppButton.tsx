import React from "react";
import { motion } from "motion/react";

export default function WhatsAppButton() {
  const whatsappUrl = "https://wa.me/917994831157?text=Hello%20Bilfinity!%20I'm%20interested%2520in%20your%20digital%20marketing%20services.";

  return (
    <div className="fixed bottom-6 left-6 sm:left-auto sm:right-6 z-40 group select-none">
      {/* Tooltip */}
      <div className="absolute bottom-16 left-0 sm:left-auto sm:right-0 bg-zinc-900 text-white text-[11px] font-semibold tracking-wide py-1.5 px-3.5 rounded-xl border border-zinc-800 shadow-xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 whitespace-nowrap font-sans flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
        Chat with Bilfinity
      </div>

      {/* Ripple Rings */}
      <div className="absolute inset-0 bg-[#25D366] rounded-full blur-[2px] scale-105 opacity-15 animate-ping duration-1000" />
      <div className="absolute inset-0 bg-[#25D366] rounded-full blur-[8px] scale-110 opacity-10 animate-pulse duration-1500" />

      {/* Main Trigger Anchor */}
      <motion.a
        id="whatsapp-float-btn"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white shadow-lg shadow-emerald-950/30 transition-colors border border-emerald-400/20"
        aria-label="Contact Bilfinity on WhatsApp"
      >
        {/* Crisp Custom WhatsApp SVG vector */}
        <svg
          className="w-7 h-7"
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12.003 2C6.479 2 2 6.479 2 12.01c0 2.015.6 3.96 1.732 5.626L2.04 22l4.502-1.424A9.918 9.918 0 0012.003 22c5.523 0 10.002-4.479 10.002-10.01C22.005 6.479 17.526 2 12.003 2zm5.727 13.9c-.244.686-1.218 1.258-1.688 1.3-1.026.09-2.274-.298-5.32-1.564-3.132-1.298-5.111-4.475-5.267-4.68-.155-.205-1.25-1.66-1.25-3.167 0-1.507.785-2.247 1.062-2.54.278-.293.61-.365.811-.365.2 0 .4.01.577.017.189.008.444-.07.694.53.255.613.876 2.133.953 2.29.078.156.131.338.02.557-.11.22-.165.358-.331.55-.166.194-.35.433-.5.58-.166.164-.34.343-.146.677.195.332.868 1.433 1.863 2.32 1.282 1.144 2.359 1.496 2.693 1.663.332.167.531.122.73-.1.198-.222.863-1.004 1.1-1.347.234-.344.467-.288.788-.167.322.122 2.04.963 2.389 1.139.349.176.582.261.666.4.084.14.084.81-.16 1.496z"
          />
        </svg>
      </motion.a>
    </div>
  );
}
