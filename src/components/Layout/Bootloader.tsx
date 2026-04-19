import React, { useEffect, useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';

/**
 * Bootloader: Seamless transitions matching the background theme.
 * Replicates the "refined professional" boot process from AI Studio.
 */
export default function Bootloader({ onComplete }: { onComplete?: () => void }) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const sequence = async () => {
      await new Promise(r => setTimeout(r, 600));
      setStage(1);
      await new Promise(r => setTimeout(r, 1200));
      setStage(2);
      await new Promise(r => setTimeout(r, 400));
      if (onComplete) onComplete();
    };
    sequence();
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-[#080707] flex items-center justify-center overflow-hidden">
      {/* Texture Layer */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=\"0 0 256 256\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"n\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"4\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23n)\"/%3E%3C/svg%3E')" }} />

      <AnimatePresence mode="wait">
        {stage < 2 && (
          <Motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8, ease: "circOut" }}
            className="flex flex-col items-center gap-6"
          >
            {/* Logo Mark */}
            <Motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-6xl font-serif text-[#c8a85f] italic tracking-tighter"
            >
              𝔽
            </Motion.div>

            {/* Progress Bar Container */}
            <div className="w-48 h-[1px] bg-white/5 relative overflow-hidden rounded-full">
              <Motion.div
                initial={{ x: "-100%" }}
                animate={{ x: stage === 0 ? "-60%" : "0%" }}
                transition={{ duration: stage === 0 ? 0.6 : 1.2, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-[#c8a85f]/40 to-transparent"
              />
            </div>

            {/* Status Text */}
            <Motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              className="text-[0.65rem] uppercase tracking-[0.3em] text-[#c8a85f]"
            >
              {stage === 0 ? "Initializing" : "Authenticating"}
            </Motion.p>
          </Motion.div>
        )}
      </AnimatePresence>

      {/* Decorative Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />
    </div>
  );
}
