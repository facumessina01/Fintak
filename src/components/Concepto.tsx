"use client";

import { motion } from "framer-motion";

const facts = [
  {
    number: "01",
    title: "No los famosos",
    description:
      "Mientras todos entrevistan a los mismos de siempre, nosotros buscamos al que estuvo detrás.",
  },
  {
    number: "02",
    title: "Historias reales",
    description:
      "Sin guión, sin marketing. Solo una conversación honesta sobre lo que realmente pasó.",
  },
  {
    number: "03",
    title: "Gente extraordinaria",
    description:
      "Tienen algo único que decir. Solo que hasta ahora nadie les preguntó.",
  },
];

export default function Concepto() {
  return (
    <section id="concepto" className="bg-[#1C1C1A] text-[#F5F0EB] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-16 max-w-2xl"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs uppercase tracking-[0.2em] text-[#B07D4F] mb-6 font-medium">
            El concepto
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight mb-6">
            No entrevistamos a Del Potro.
            <br />
            Entrevistamos a su entrenador.
          </h2>
          <p className="text-[#8A8A85] text-lg leading-relaxed">
            Hay personas que estuvieron en el lugar indicado, en el momento
            indicado, y lo hicieron posible. Esas personas rara vez tienen un
            micrófono. Shorty les da uno.
          </p>
        </motion.div>

        {/* Facts grid — cada card aparece en cascada al scrollear */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#4A4A47]/30">
          {facts.map((fact, i) => (
            <motion.div
              key={fact.number}
              className="bg-[#1C1C1A] p-8 hover:bg-[#2A2A27] transition-colors"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="text-[#B07D4F] text-sm font-mono mb-4 block">
                {fact.number}
              </span>
              <h3 className="font-display text-xl font-bold mb-3">
                {fact.title}
              </h3>
              <p className="text-[#8A8A85] leading-relaxed text-sm">
                {fact.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Quote — entra desde la izquierda */}
        <motion.div
          className="mt-16 border-l-2 border-[#B07D4F] pl-8 max-w-xl"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <blockquote className="font-display text-2xl italic text-[#EDE6DC] leading-relaxed">
            &quot;El éxito siempre tiene cómplices. Nosotros los encontramos.&quot;
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
