// app/components/About.tsx
import Image from 'next/image';
import { 
  SiArchlinux, 
  SiCisco, 
  SiI3, 
  SiNextdotjs, 
  SiSupabase, 
  SiPython, 
  SiGnubash 
} from 'react-icons/si';
import { FiDownload, FiLock } from 'react-icons/fi';

const About = () => {
  const coreSkills = [
    { name: 'Arch Linux', icon: SiArchlinux, color: '#1793D1' },
    { name: 'Networking (TCP/IP)', icon: SiCisco, color: '#1BA0D7' },
    { name: 'Cybersecurity', icon: FiLock, color: '#00FF41' },
    { name: 'i3wm', icon: SiI3, color: '#52B788' },
    { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF' },
    { name: 'Supabase', icon: SiSupabase, color: '#3ECF8E' },
    { name: 'Python', icon: SiPython, color: '#3776AB' },
    { name: 'Bash', icon: SiGnubash, color: '#4EAA25' },
  ];

  return (
    <section
      id="about"
      className="py-16 sm:py-20 md:py-28 bg-background text-text-main border-t border-white/[0.03]"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-center">
          
          {/* Image */}
          <div className="md:col-span-5 flex justify-center md:justify-start">
            <div className="relative w-full max-w-[240px] sm:max-w-[280px] md:max-w-[320px] lg:max-w-[360px] aspect-[4/5] overflow-hidden">
              <Image
                src="/about.jpg"
                alt="Emmanuel Bilson - À propos"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 240px, (max-width: 768px) 280px, (max-width: 1024px) 320px, 360px"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.06]" />
            </div>
          </div>

          {/* Texte */}
          <div className="md:col-span-7 space-y-5 md:space-y-6">
            <div className="space-y-2">
              <span className="inline-block text-[#ff1111] text-xs sm:text-sm font-medium tracking-[0.3em] uppercase border-b border-[#ff1111]/20 pb-2">
                About me
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                <span className="text-white">Who</span>{' '}
                <span className="text-white/30">Am I</span>
              </h2>
            </div>

            <div className="text-white/40 text-sm sm:text-base leading-relaxed font-light space-y-3 md:space-y-4 max-w-xl">
              <p>
                Actuellement en deuxième année de Génie Informatique, je me définis avant tout par ma passion pour les infrastructures, la sécurité et l&apos;optimisation des systèmes. Loin des interfaces pré-configurées, j&apos;évolue au quotidien dans des environnements maîtrisés de A à Z (notamment sous Arch Linux), ce qui me donne une compréhension profonde de la gestion des processus et de l&apos;automatisation.
              </p>
              <p>
                Mon objectif est de concevoir des architectures réseaux résilientes et de mettre en œuvre des stratégies de cybersécurité défensives ou offensives éprouvées. Rigoureux et orienté solution, j&apos;allie mes compétences académiques à des projets pratiques intensifs pour répondre aux exigences du monde de la tech et de la sécurité informatique.
              </p>
            </div>

            {/* Skills avec effet glass iOS 26 - Compatible Safari */}
            <div className="pt-1 md:pt-2">
              <div 
                className="relative rounded-xl overflow-hidden"
                style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  backdropFilter: 'blur(40px) saturate(150%)',
                  WebkitBackdropFilter: 'blur(40px) saturate(150%)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                }}
              >
                {/* Glass highlight gradient */}
                <div 
                  className="absolute inset-0 rounded-xl"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 50%, rgba(255,255,255,0.02) 100%)',
                  }}
                />
                
                {/* Skills grid */}
                <div className="relative grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 p-3 md:p-4">
                  {coreSkills.map((skill, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 hover:bg-white/[0.06] group"
                      style={{
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid rgba(255, 255, 255, 0.04)',
                      }}
                    >
                      <skill.icon 
                        className="w-3.5 h-3.5 md:w-4 md:h-4 flex-shrink-0 transition-transform duration-300 group-hover:scale-110" 
                        style={{ color: skill.color }}
                      />
                      <span className="text-xs font-medium text-white/60 group-hover:text-white/80 transition-colors duration-300 truncate">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CV Button - Style encadré rouge */}
            <div className="pt-3 md:pt-4 flex">
              <a
                href="/cv-emmanuel-bilson.pdf"
                download
                className="relative inline-flex items-center gap-3 group"
              >
                <span className="absolute inset-0 bg-[#ff1111] transition-all duration-300 group-hover:bg-[#ff1111]/90" />
                
                <span className="relative flex items-center gap-3 text-white text-xs sm:text-sm font-bold tracking-[0.2em] uppercase px-6 sm:px-8 py-3 sm:py-3.5 transition-all duration-300 group-hover:gap-4">
                  <FiDownload className="w-4 h-4" />
                  Download CV
                </span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;