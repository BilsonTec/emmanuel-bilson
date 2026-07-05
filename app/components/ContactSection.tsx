// app/components/ContactSection.tsx
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-20 md:py-24 bg-[#121212] text-text-main border-t border-white/5 overflow-hidden"
    >
      {/* Ambient glow — same language as the rest of the site */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px]"
          style={{
            background:
              "radial-gradient(ellipse, rgba(255,17,17,0.05), transparent 70%)",
          }}
        />
      </div>

      <div className="relative container mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8 md:gap-10">
          {/* CÔTÉ GAUCHE : Textes */}
          <div className="space-y-3.5 max-w-xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight uppercase text-white leading-snug">
              Let&apos;s work together on your{" "}
              <span className="text-[#ff1111]">next project</span>
            </h2>
            <p className="text-white/40 text-xs sm:text-sm leading-relaxed font-light">
              Une infrastructure à sécuriser, un réseau à auditer ou un projet
              d&apos;automatisation à concevoir ? Discutons de vos besoins
              techniques pour mettre en place des solutions performantes et
              résilientes.
            </p>
          </div>

          {/* CÔTÉ DROIT : Bouton d'action */}
          <div className="shrink-0 pt-2 md:pt-0">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 bg-[#ff1111] hover:bg-[#d90e0e] text-white font-medium tracking-wider text-xs uppercase px-7 py-3.5 transition-all duration-300 shadow-lg shadow-[#ff1111]/10 hover:shadow-[#ff1111]/20 hover:-translate-y-0.5"
            >
              Contact
              <FiArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}