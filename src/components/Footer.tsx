export default function Footer() {
  return (
    <footer className="bg-[#1C1C1A] text-[#F5F0EB] py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-12 mb-12">
          {/* Brand */}
          <div className="max-w-xs">
            <p className="font-display text-3xl font-bold mb-4">Shorty</p>
            <p className="text-[#8A8A85] text-sm leading-relaxed">
              Las historias que nadie te contó. Un podcast sobre las personas
              detrás del éxito.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col sm:flex-row gap-12">
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-[#B07D4F] mb-4 font-medium">
                Navegar
              </p>
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href="#concepto"
                    className="text-sm text-[#8A8A85] hover:text-[#F5F0EB] transition-colors"
                  >
                    El concepto
                  </a>
                </li>
                <li>
                  <a
                    href="#episodios"
                    className="text-sm text-[#8A8A85] hover:text-[#F5F0EB] transition-colors"
                  >
                    Episodios
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-[#B07D4F] mb-4 font-medium">
                Seguinos
              </p>
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#8A8A85] hover:text-[#F5F0EB] transition-colors"
                  >
                    YouTube
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#8A8A85] hover:text-[#F5F0EB] transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://spotify.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#8A8A85] hover:text-[#F5F0EB] transition-colors"
                  >
                    Spotify
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#4A4A47]/40 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#8A8A85] text-xs">
            © {new Date().getFullYear()} Shorty. Todos los derechos reservados.
          </p>
          <p className="text-[#8A8A85] text-xs">
            Hecho con café ☕ y buenas conversaciones
          </p>
        </div>
      </div>
    </footer>
  );
}
