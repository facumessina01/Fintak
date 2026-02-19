"use client";

import { motion } from "framer-motion";

const episodes = [
  {
    number: "EP. 01",
    guest: "Marcelo Álvarez",
    role: "Entrenador de Juan Martín Del Potro — US Open 2009",
    description:
      "Estar en el box cuando Del Potro levantó el trofeo. Cómo se prepara a un campeón que nadie esperaba. Los tres meses que cambiaron todo.",
    tag: "Deporte",
    duration: "1h 12m",
  },
  {
    number: "EP. 02",
    guest: "Verónica Ramírez",
    role: "Ex Directora de Operaciones — Unicornio argentino (salida exitosa)",
    description:
      "Construir una empresa de 0 a 500 personas sin que nadie sepa tu nombre. La cultura que nadie ve desde afuera y las decisiones que nadie quiere tomar.",
    tag: "Negocios",
    duration: "58m",
  },
  {
    number: "EP. 03",
    guest: "Carlos 'Toro' Méndez",
    role: "Productor musical — 3 discos de platino, ninguno bajo su nombre",
    description:
      "Treinta años haciendo hits para otros. Por qué prefirió quedarse en las sombras y lo que aprendió de cada artista que pasó por su estudio.",
    tag: "Música",
    duration: "1h 4m",
  },
];

export default function Episodios() {
  return (
    <section id="episodios" className="bg-[#F5F0EB] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-16 gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#B07D4F] mb-4 font-medium">
              Episodios
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#1C1C1A] leading-tight">
              Últimas
              <br />
              conversaciones
            </h2>
          </div>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#B07D4F] border-b border-[#B07D4F] pb-0.5 hover:text-[#8A6139] hover:border-[#8A6139] transition-colors self-start sm:self-auto whitespace-nowrap"
          >
            Ver todos →
          </a>
        </motion.div>

        {/* Episodes list — cada fila entra desde la izquierda con stagger */}
        <div className="divide-y divide-[#EDE6DC]">
          {episodes.map((ep, i) => (
            <motion.div
              key={ep.number}
              className="group py-8 flex flex-col md:flex-row md:items-start gap-6 cursor-pointer hover:bg-[#EDE6DC] -mx-4 px-4 transition-colors"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.65,
                delay: i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* Episode number */}
              <span className="text-[#8A8A85] text-sm font-mono min-w-[60px]">
                {ep.number}
              </span>

              {/* Content */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h3 className="font-display text-xl font-bold text-[#1C1C1A]">
                    {ep.guest}
                  </h3>
                  <span className="text-xs uppercase tracking-wider text-[#B07D4F] bg-[#B07D4F]/10 px-2 py-0.5">
                    {ep.tag}
                  </span>
                </div>
                <p className="text-[#4A4A47] text-sm mb-3 italic">{ep.role}</p>
                <p className="text-[#4A4A47] text-sm leading-relaxed max-w-2xl">
                  {ep.description}
                </p>
              </div>

              {/* Right side */}
              <div className="flex md:flex-col items-center md:items-end gap-4 md:gap-2 min-w-fit">
                <span className="text-[#8A8A85] text-xs">{ep.duration}</span>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs bg-[#1C1C1A] text-[#F5F0EB] px-4 py-2 group-hover:bg-[#B07D4F] transition-colors whitespace-nowrap"
                >
                  Ver episodio
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Coming soon */}
        <motion.div
          className="mt-12 bg-[#EDE6DC] p-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="text-[#8A8A85] text-sm uppercase tracking-wider mb-2">
            Próximamente
          </p>
          <p className="font-display text-lg text-[#1C1C1A]">
            Nuevos episodios cada dos semanas
          </p>
        </motion.div>
      </div>
    </section>
  );
}
