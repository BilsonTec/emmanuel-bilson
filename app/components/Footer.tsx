// app/components/Footer.tsx
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#08090a] text-text-main border-t border-white/5 py-12">
      <div className="container mx-auto px-5 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* GAUCHE : Logo stylisé */}
        <Link href="/" className="text-xl font-black tracking-tighter text-white group">
          BIL<span className="text-[#ff1111] group-hover:text-[#d90e0e] transition-colors">SON</span>
          <span className="text-[#ff1111]">.</span>
        </Link>

        {/* DROITE : Icônes WhatsApp, LinkedIn, Instagram */}
        <div className="flex items-center gap-6">
          {/* WhatsApp */}
          <a 
            href="https://wa.me/225XXXXXXXX" // Remplace par ton numéro avec l'indicatif 225
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/40 hover:text-[#ff1111] transition-colors duration-300"
            aria-label="WhatsApp"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.858.002-2.634-1.023-5.11-2.885-6.974C16.526 1.908 14.053.883 11.422.883c-5.44 0-9.863 4.42-9.867 9.861-.001 1.73.458 3.422 1.33 4.925L1.9 21.085l5.747-1.506z"/>
            </svg>
          </a>

          {/* LinkedIn */}
          <a 
            href="https://linkedin.com/in/mon-profil" // Remplace par ton lien LinkedIn
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/40 hover:text-[#ff1111] transition-colors duration-300"
            aria-label="LinkedIn"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </a>

          {/* Instagram */}
          <a 
            href="https://instagram.com/mon-compte" // Remplace par ton lien Instagram
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/40 hover:text-[#ff1111] transition-colors duration-300"
            aria-label="Instagram"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
        </div>

      </div>
    </footer>
  );
}