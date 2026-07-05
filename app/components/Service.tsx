// app/components/Services.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { FiX, FiChevronRight } from "react-icons/fi";

export default function Services() {
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const scrollYRef = useRef(0);

  useEffect(() => {
    if (selectedService !== null) {
      const id = requestAnimationFrame(() => setIsVisible(true));
      return () => cancelAnimationFrame(id);
    }
  }, [selectedService]);

  const closeModal = () => {
    setIsVisible(false);
    setTimeout(() => {
      setSelectedService(null);
    }, 300);
  };

  // Scroll lock — merged into a single effect. Splitting "remove the lock"
  // and "restore the scroll position" into two separate effects (as before)
  // left a gap where the browser could paint a frame with the body back at
  // scrollTop 0 before the second effect scrolled it back down — that's
  // exactly the "jumps to top then back" glitch. Doing both in the same
  // effect call keeps them atomic.
  useEffect(() => {
    if (selectedService !== null) {
      scrollYRef.current = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollYRef.current}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";

      // If <html> has scroll-smooth (common with Tailwind, e.g. for the
      // Hero's scroll-mt-20 anchor), this scrollTo would otherwise animate
      // — visibly sliding up from 0 to the saved position, which reads as
      // "jumps to top then comes back". Forcing scroll-behavior: auto for
      // this one call makes it an instant, invisible jump instead.
      const html = document.documentElement;
      const previousScrollBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      window.scrollTo(0, scrollYRef.current);
      html.style.scrollBehavior = previousScrollBehavior;
    }

    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
    };
  }, [selectedService]);

  const servicesList = [
    {
      image: "/services/linux.jpg",
      title: "Administration Linux",
      description:
        "Installation, configuration et durcissement d'environnements Linux (Arch Linux). Automatisation de tâches système via scripts Bash.",
      details:
        "De l'installation bare-metal à la configuration post-installation, je maîtrise l'écosystème Linux. Spécialisé sous Arch Linux, je mets en place des environnements minimalistes, sécurisés et hautement personnalisés. Automatisation des backups, monitoring système et gestion des services avec systemd.",
    },
    {
      image: "/services/network.jpg",
      title: "Architecture Réseau",
      description:
        "Conception et simulation d'infrastructures sous Cisco Packet Tracer. Routage, configuration de VLANs sécurisés et adressage IP.",
      details:
        "Conception d'architectures réseau scalables et sécurisées. Mise en place de VLANs, routage inter-VLAN, ACLs, et sécurisation des accès. Simulation et tests sous Cisco Packet Tracer avant déploiement. Documentation complète des topologies.",
    },
    {
      image: "/services/security.jpg",
      title: "Cybersécurité",
      description:
        "Analyses de flux et détection d'anomalies protocolaires avec Wireshark. Audit de surface d'attaque et scans de vulnérabilités.",
      details:
        "Analyse approfondie du trafic réseau avec Wireshark pour détecter les anomalies et les tentatives d'intrusion. Scan de vulnérabilités, durcissement des systèmes et mise en place de bonnes pratiques de sécurité. Veille constante sur les nouvelles menaces.",
    },
    {
      image: "/services/infra.jpg",
      title: "Gestion d'Infrastructure",
      description:
        "Supervision des services serveurs et déploiement d'outils d'administration en ligne de commande pour une performance optimale.",
      details:
        "Supervision proactive des services critiques avec des outils en ligne de commande. Gestion des logs, monitoring des ressources et alertes en temps réel. Déploiement et maintenance de serveurs web, bases de données et services applicatifs.",
    },
    {
      image: "/services/automation.jpg",
      title: "Systèmes Automatisés",
      description:
        "Interfaçage matériel et microcontrôleurs pour des prototypes d'automatisation physique.",
      details:
        "Programmation de microcontrôleurs (Arduino, ESP32) pour l'automatisation physique. Interfaçage capteurs/actionneurs, communication série et protocoles industriels légers. Du prototype à la solution fonctionnelle.",
    },
    {
      image: "/services/web.jpg",
      title: "Intégration Web Full-Stack",
      description:
        "Développement d'interfaces modernes connectées à des bases de données sécurisées via Supabase.",
      details:
        "Création d'applications web modernes avec Next.js et Supabase. Authentification sécurisée, base de données en temps réel et stockage de fichiers. Interface administrateur et dashboards de monitoring.",
    },
  ];

  return (
    <section
      id="services"
      className="relative py-16 sm:py-20 md:py-28 bg-[#08090a] text-text-main border-t border-white/[0.03] overflow-hidden"
    >
      {/* Ambient corner glows */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute -top-24 -left-24 w-[420px] h-[420px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,17,17,0.08), transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-24 -right-24 w-[420px] h-[420px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,17,17,0.06), transparent 70%)",
          }}
        />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        {/* En-tête */}
        <div className="mb-8 md:mb-16">
          <span className="inline-block text-[#ff1111] text-xs sm:text-sm font-medium tracking-[0.3em] uppercase border-b border-[#ff1111]/20 pb-2">
            My Services
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mt-3">
            <span className="text-white">What</span>{" "}
            <span className="text-white/30">Can I Do</span>
          </h2>
        </div>

        {/* Grille desktop */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-3">
          {servicesList.map((service, index) => (
            <button
              key={index}
              onClick={() => setSelectedService(index)}
              className="relative group text-left overflow-hidden aspect-[4/3] ring-1 ring-inset ring-white/[0.04] hover:ring-white/[0.1] transition-all duration-500"
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover transition-all duration-700 group-hover:scale-105 group-hover:blur-[1.5px]"
                sizes="(max-width: 1024px) 50vw, 33vw"
              />

              <div className="absolute inset-0 bg-[#ff1111]/10 group-hover:bg-[#ff1111]/[0.18] transition-colors duration-500" />

              <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-black/95 via-black/70 to-transparent" />

              <div className="absolute inset-0 flex flex-col justify-end p-5">
                <h3 className="text-sm font-bold tracking-wide text-white mb-1.5 group-hover:text-[#ff1111] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-white/60 text-xs leading-relaxed font-light line-clamp-2 group-hover:text-white/75 transition-colors duration-300">
                  {service.description}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Grille mobile */}
        <div className="md:hidden grid grid-cols-2 gap-2.5">
          {servicesList.map((service, index) => (
            <button
              key={index}
              onClick={() => setSelectedService(index)}
              className="relative text-left overflow-hidden aspect-[4/5] ring-1 ring-inset ring-white/[0.06] active:ring-[#ff1111]/40 transition-all"
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
                sizes="50vw"
              />

              <div className="absolute inset-0 bg-[#ff1111]/[0.08]" />
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/95 via-black/55 to-transparent" />

              <div className="absolute inset-0 flex flex-col justify-end p-3">
                <h3 className="text-[13px] font-bold leading-tight text-white">
                  {service.title}
                </h3>
              </div>

              <span className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-sm">
                <FiChevronRight className="w-3.5 h-3.5 text-white/70" />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Popup / Modal */}
      {selectedService !== null && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-3 md:p-4"
          onClick={closeModal}
        >
          <div
            className={`absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          />

          <div
            className={`relative w-full md:max-w-lg bg-[#121212] border border-white/[0.06] rounded-2xl overflow-hidden max-h-[75vh] flex flex-col
              transition-all duration-300 ease-out
              ${isVisible ? "translate-y-0 opacity-100 md:scale-100" : "translate-y-8 opacity-0 md:scale-95"}
            `}
            style={{
              backdropFilter: "blur(40px)",
              WebkitBackdropFilter: "blur(40px)",
              marginBottom: "max(0.5rem, env(safe-area-inset-bottom))",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag handle mobile */}
            <div className="md:hidden flex justify-center pt-2.5 pb-1 flex-shrink-0">
              <span className="w-9 h-1 rounded-full bg-white/15" />
            </div>

            <div className="relative h-44 md:h-48 flex-shrink-0">
              <Image
                src={servicesList[selectedService].image}
                alt={servicesList[selectedService].title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent" />
              <div className="absolute inset-0 bg-[#ff1111]/10" />

              <button
                onClick={closeModal}
                className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-black/50 backdrop-blur-sm border border-white/10 rounded-full"
                aria-label="Fermer"
              >
                <FiX className="w-4 h-4 text-white/70" />
              </button>
            </div>

            <div className="p-5 md:p-6 overflow-y-auto flex-1">
              <h3 className="text-lg font-bold text-white mb-2">
                {servicesList[selectedService].title}
              </h3>
              <p className="text-white/55 text-sm leading-relaxed font-light mb-4">
                {servicesList[selectedService].description}
              </p>
              <p className="text-white/65 text-sm leading-relaxed font-light">
                {servicesList[selectedService].details}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}