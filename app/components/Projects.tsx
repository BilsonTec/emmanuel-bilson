// app/components/Projects.tsx
import { supabase } from "@/app/lib/supabase";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import ProjectCard from "./ProjectCard";

// How many projects show on the homepage teaser before "Voir plus" kicks in.
// Everything else about the button (whether it shows, and the count in its
// label) is derived from the real data below, never hardcoded.
const HOMEPAGE_LIMIT = 4;

export default async function Projects() {
  const { data: projects, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Erreur Projets:", error.message);
    return null;
  }

  if (!projects || projects.length === 0) {
    return null;
  }

  const visibleProjects = projects.slice(0, HOMEPAGE_LIMIT);
  const remaining = projects.length - visibleProjects.length;

  return (
    <section
      id="projects"
      className="relative py-16 sm:py-20 md:py-28 bg-[#08090a] text-text-main border-t border-white/[0.03] overflow-hidden"
    >
      {/* Ambient corner glows — same language as Services/Hero */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute -top-24 -right-24 w-[420px] h-[420px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,17,17,0.07), transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-24 -left-24 w-[420px] h-[420px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,17,17,0.06), transparent 70%)",
          }}
        />
      </div>

      <div className="relative container mx-auto px-5 sm:px-6 lg:px-8">
        {/* En-tête de section */}
        <div className="mb-10 md:mb-16">
          <span className="inline-block text-[#ff1111] text-xs md:text-sm font-medium tracking-[0.3em] uppercase border-b border-[#ff1111]/20 pb-2">
            &gt; Mes Réalisations
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight uppercase text-white mt-3">
            Projects <span className="text-[#ff1111]">.</span>
          </h2>
        </div>

        {/* Grille des projets */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {remaining > 0 && (
          <div className="mt-10 md:mt-14 flex justify-center">
            <Link
              href="/projets"
              className="inline-flex items-center gap-2 text-xs md:text-sm font-medium tracking-[0.2em] uppercase text-white/70 hover:text-[#ff1111] border border-white/10 hover:border-[#ff1111]/40 px-6 py-3 transition-all duration-300"
            >
              Voir tous les projets ({projects.length})
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}