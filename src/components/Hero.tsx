"use client";

import { motion } from "framer-motion";

const lines = ["Las historias", "que nadie", "te contó"];

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 bg-[#F5F0EB]">
      <div className="max-w-4xl mx-auto text-center">
        {/* Eyebrow */}
        <motion.p
          className="text-xs uppercase tracking-[0.2em] text-[#B07D4F] mb-8 font-medium"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Un podcast diferente
        </motion.p>

        {/* Main headline — each line cae desde arriba con stagger */}
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-[#1C1C1A] leading-[1.05] mb-8">
          {lines.map((line, i) => (
            <motion.span
              key={i}
              className="block"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.3 + i * 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {line}
            </motion.span>
          ))}
        </h1>

        {/* Subheadline */}
        <motion.p
          className="text-lg sm:text-xl text-[#4A4A47] max-w-2xl mx-auto leading-relaxed mb-12"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.95 }}
        >
          No entrevistamos a los famosos. Entrevistamos a las personas que
          hicieron posible su éxito. El entrenador detrás del campeón. El
          director que nadie recuerda. Las historias reales de gente
          extraordinaria.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.15 }}
        >
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-[#1C1C1A] text-[#F5F0EB] px-8 py-4 text-sm font-medium tracking-wide hover:bg-[#B07D4F] transition-colors"
          >
            Ver en YouTube
          </a>
          <a
            href="#episodios"
            className="w-full sm:w-auto border border-[#1C1C1A] text-[#1C1C1A] px-8 py-4 text-sm font-medium tracking-wide hover:bg-[#EDE6DC] transition-colors text-center"
          >
            Explorar episodios
          </a>
        </motion.div>

        {/* Decorative divider */}
        <motion.div
          className="mt-20 flex items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
        >
          <motion.div
            className="h-px bg-[#B07D4F]/40"
            initial={{ width: 0 }}
            animate={{ width: 64 }}
            transition={{ duration: 0.8, delay: 1.7 }}
          />
          <span className="text-[#8A8A85] text-xs uppercase tracking-[0.2em]">
            Scroll para explorar
          </span>
          <motion.div
            className="h-px bg-[#B07D4F]/40"
            initial={{ width: 0 }}
            animate={{ width: 64 }}
            transition={{ duration: 0.8, delay: 1.7 }}
          />
        </motion.div>
      </div>
    </section>
  );
}
