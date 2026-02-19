export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 bg-[#F5F0EB]">
      <div className="max-w-4xl mx-auto text-center">
        {/* Eyebrow */}
        <p className="text-xs uppercase tracking-[0.2em] text-[#B07D4F] mb-8 font-medium">
          Un podcast diferente
        </p>

        {/* Main headline */}
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-[#1C1C1A] leading-[1.05] mb-8">
          Las historias
          <br />
          que nadie
          <br />
          te contó
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-[#4A4A47] max-w-2xl mx-auto leading-relaxed mb-12">
          No entrevistamos a los famosos. Entrevistamos a las personas que
          hicieron posible su éxito. El entrenador detrás del campeón. El
          director que nadie recuerda. Las historias reales de gente
          extraordinaria.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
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
        </div>

        {/* Decorative divider */}
        <div className="mt-20 flex items-center justify-center gap-4">
          <div className="h-px w-16 bg-[#B07D4F]/40" />
          <span className="text-[#8A8A85] text-xs uppercase tracking-[0.2em]">
            Scroll para explorar
          </span>
          <div className="h-px w-16 bg-[#B07D4F]/40" />
        </div>
      </div>
    </section>
  );
}
