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
        <div className="mb-16 max-w-2xl">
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
        </div>

        {/* Facts grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#4A4A47]/30">
          {facts.map((fact) => (
            <div
              key={fact.number}
              className="bg-[#1C1C1A] p-8 hover:bg-[#2A2A27] transition-colors"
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
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="mt-16 border-l-2 border-[#B07D4F] pl-8 max-w-xl">
          <blockquote className="font-display text-2xl italic text-[#EDE6DC] leading-relaxed">
            &quot;El éxito siempre tiene cómplices. Nosotros los encontramos.&quot;
          </blockquote>
        </div>
      </div>
    </section>
  );
}
