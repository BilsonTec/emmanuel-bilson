// app/components/Hero.tsx
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pb-12 md:pb-0 scroll-mt-20 text-text-main overflow-hidden"
      style={{ paddingTop: "calc(7rem + env(safe-area-inset-top))" }}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#08090a]" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 20% 15%, rgba(255,17,17,0.06), transparent 60%)",
        }}
      />

      <div className="relative container mx-auto px-5 sm:px-6 lg:px-8">
        {/* Mobile Layout */}
        <div className="md:hidden flex flex-col items-center text-center">
          {/* Photo */}
          <div className="mb-6 mt-2 relative w-[240px] h-[240px]">
            <Image
              src="/hero-bilson.jpg"
              alt="Emmanuel Bilson"
              fill
              className="object-cover object-center"
              priority
              sizes="240px"
            />
          </div>

          {/* Texte Mobile */}
          <div className="space-y-5 max-w-sm">
            <span className="inline-block text-[#ff1111] text-xs font-medium tracking-[0.3em] uppercase border-b border-[#ff1111]/20 pb-2">
              Hello, My Name Is
            </span>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-none">
              <span className="text-white">Emmanuel</span>
              <br />
              <span className="text-white/30">Bilson</span>
            </h1>

            <p className="text-white/40 text-sm leading-relaxed font-light px-2">
              Étudiant en Génie Informatique, passionné par l&apos;administration des
              systèmes, l&apos;architecture des réseaux et la cybersécurité.
            </p>

            {/* Bouton dans cadre rouge */}
            <div className="pt-2 flex justify-center">
              <Link
                href="#contact"
                className="relative inline-block"
              >
                {/* Cadre rouge */}
                <span className="absolute inset-0 bg-[#ff1111]" />
                
                {/* Texte */}
                <span className="relative block text-white text-xs font-bold tracking-[0.2em] uppercase px-8 py-3.5 transition-all duration-300 hover:px-10">
                  Contact me
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Layout Desktop */}
        <div className="hidden md:grid grid-cols-2 gap-8 items-center">
          {/* CÔTÉ GAUCHE */}
          <div className="space-y-6 md:space-y-8 py-8 md:py-20">
            <div className="space-y-3 md:space-y-4">
              <span className="inline-block text-[#ff1111] text-xs md:text-sm font-medium tracking-[0.3em] uppercase border-b border-[#ff1111]/20 pb-2">
                Hello, My Name Is
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-none">
                <span className="text-white">Emmanuel</span>
                <br />
                <span className="text-white/30">Bilson</span>
              </h1>
            </div>

            <p className="text-white/40 text-sm md:text-base max-w-md leading-relaxed font-light">
              Étudiant en Génie Informatique, passionné par l&apos;administration des
              systèmes, l&apos;architecture des réseaux et la cybersécurité.
            </p>

            {/* Bouton dans cadre rouge */}
            <div className="pt-4 flex">
              <Link
                href="#contact"
                className="relative inline-block group"
              >
                {/* Cadre rouge */}
                <span className="absolute inset-0 bg-[#ff1111] transition-colors duration-300 group-hover:bg-[#ff1111]/90" />
                
                {/* Texte */}
                <span className="relative block text-white text-sm font-bold tracking-[0.2em] uppercase px-10 py-4 transition-all duration-300 group-hover:px-12">
                  Contact me
                </span>
              </Link>
            </div>
          </div>

          {/* CÔTÉ DROIT - Photo Desktop */}
          <div className="flex justify-end">
            <div className="relative w-full max-w-[420px] lg:max-w-[460px] aspect-square">
              <Image
                src="/hero-bilson.jpg"
                alt="Emmanuel Bilson"
                fill
                className="object-cover object-center"
                priority
                sizes="(max-width: 1024px) 420px, 460px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;