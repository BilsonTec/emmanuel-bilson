/* eslint-disable react-hooks/refs */
/* eslint-disable react-hooks/set-state-in-effect */
// app/components/CertificationsCarousel.tsx
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight, FiPause, FiPlay } from "react-icons/fi";

type Certification = {
  id: string;
  name: string;
  issuer: string;
  issue_date: string;
  expiration_date: string | null;
  credential_id: string | null;
  credential_url: string | null;
  badge_url: string | null;
  image_url: string | null;
};

export default function CertificationsCarousel({
  certs,
}: {
  certs: Certification[];
}) {
  // A single certification isn't a carousel — no arrows, no counter, no
  // autoplay, just the card. Building "carousel controls" for one item is
  // exactly the kind of static, doesn't-match-the-data UI to avoid.
  if (certs.length === 1) {
    return (
      <div className="max-w-md mx-auto">
        <CertCard cert={certs[0]} />
      </div>
    );
  }

  return <Carousel certs={certs} />;
}

function Carousel({ certs }: { certs: Certification[] }) {
  const autoplay = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center" },
    [autoplay.current]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const toggleAutoplay = () => {
    const plugin = emblaApi?.plugins()?.autoplay;
    if (!plugin) return;
    isPlaying ? plugin.stop() : plugin.play();
    setIsPlaying((v) => !v);
  };

  return (
    <div className="relative">
      {/* Fog — narrower on mobile so it fades the edge card only, without
          eating into the centered card's own padding on small screens. */}
      <div
        className="absolute inset-y-0 left-0 w-8 md:w-28 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, #121212 0%, rgba(18,18,18,0) 100%)",
        }}
      />
      <div
        className="absolute inset-y-0 right-0 w-8 md:w-28 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(to left, #121212 0%, rgba(18,18,18,0) 100%)",
        }}
      />

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex touch-pan-y -mx-1.5 md:-mx-2.5">
          {certs.map((cert) => (
            <div
              key={cert.id}
              className="min-w-0 shrink-0 grow-0 basis-[88%] sm:basis-[60%] md:basis-1/2 lg:basis-1/3 px-1.5 md:px-2.5"
            >
              <CertCard cert={cert} />
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 md:gap-3 mt-7 md:mt-9">
        <button
          onClick={scrollPrev}
          aria-label="Certification précédente"
          className="w-10 h-10 md:w-11 md:h-11 flex items-center justify-center border border-white/10 text-white/60 hover:text-[#ff1111] hover:border-[#ff1111]/40 active:scale-95 transition-all"
        >
          <FiChevronLeft className="w-4 h-4" />
        </button>

        <button
          onClick={toggleAutoplay}
          aria-label={
            isPlaying ? "Mettre le défilement en pause" : "Reprendre le défilement"
          }
          className="w-10 h-10 md:w-11 md:h-11 flex items-center justify-center border border-white/10 text-white/60 hover:text-[#ff1111] hover:border-[#ff1111]/40 active:scale-95 transition-all"
        >
          {isPlaying ? <FiPause className="w-4 h-4" /> : <FiPlay className="w-4 h-4" />}
        </button>

        <button
          onClick={scrollNext}
          aria-label="Certification suivante"
          className="w-10 h-10 md:w-11 md:h-11 flex items-center justify-center border border-white/10 text-white/60 hover:text-[#ff1111] hover:border-[#ff1111]/40 active:scale-95 transition-all"
        >
          <FiChevronRight className="w-4 h-4" />
        </button>

        <span className="ml-1.5 md:ml-2 text-xs font-mono text-white/30 tabular-nums">
          {String(selectedIndex + 1).padStart(2, "0")} /{" "}
          {String(certs.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

function CertCard({ cert }: { cert: Certification }) {
  const badge = cert.badge_url || cert.image_url;
  const isExpired =
    cert.expiration_date !== null && new Date(cert.expiration_date) < new Date();

  // Fallback derived from real data (the certification's own name) instead
  // of a generic static icon.
  const monogram = cert.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div className="relative h-full bg-gradient-to-b from-[#111213] to-[#0a0b0c] border border-white/[0.06] p-5 md:p-7 flex flex-col justify-between group hover:border-[#ff1111]/35 hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_20px_40px_-15px_rgba(255,17,17,0.15)]">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="relative w-12 h-12 md:w-14 md:h-14 flex-shrink-0 flex items-center justify-center bg-white/[0.03] ring-1 ring-white/[0.06] group-hover:ring-[#ff1111]/40 overflow-hidden transition-all duration-300">
            {badge ? (
              <Image
                src={badge}
                alt={cert.name}
                fill
                unoptimized
                className="object-contain p-2 md:p-2.5"
                sizes="56px"
              />
            ) : (
              <span className="text-base md:text-lg font-bold tracking-tight text-[#ff1111]">
                {monogram}
              </span>
            )}
          </div>

          {/* Status — computed from expiration_date, sits inline instead of
              absolutely positioned so it can never collide with long titles. */}
          {cert.expiration_date && (
            <span
              className={`flex-shrink-0 flex items-center gap-1.5 text-[10px] font-medium tracking-widest uppercase pt-1 ${
                isExpired ? "text-[#ff1111]/70" : "text-emerald-500/70"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isExpired ? "bg-[#ff1111]/70" : "bg-emerald-500/70"
                }`}
              />
              {isExpired ? "Expirée" : "Active"}
            </span>
          )}
        </div>

        <div className="space-y-1.5">
          <p className="text-white/50 font-medium text-[11px] tracking-[0.2em] uppercase truncate">
            {cert.issuer}
          </p>
          <h3 className="text-base md:text-lg font-bold tracking-wide text-white group-hover:text-[#ff1111] transition-colors duration-300 line-clamp-2">
            {cert.name}
          </h3>
        </div>

        <div className="space-y-1 pt-1">
          <p className="text-white/30 text-xs font-light">
            {new Date(cert.issue_date).toLocaleDateString("fr-FR", {
              year: "numeric",
              month: "long",
            })}
          </p>
          {cert.credential_id && (
            <p className="text-white/20 text-[11px] font-mono truncate">
              {cert.credential_id}
            </p>
          )}
        </div>
      </div>

      {cert.credential_url && (
        <div className="mt-6 md:mt-7 pt-4 border-t border-white/[0.06]">
          <a
            href={cert.credential_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-white/50 hover:text-[#ff1111] transition-colors duration-200 border-b border-transparent hover:border-[#ff1111]/40 pb-0.5"
          >
            Vérifier <span className="text-sm">→</span>
          </a>
        </div>
      )}
    </div>
  );
}