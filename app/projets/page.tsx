// app/projets/page.tsx
import { supabase } from "@/app/lib/supabase";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import ProjectCard from "@/app/components/ProjectCard";

export const metadata = {
  title: "Tous les projets — Emmanuel Bilson",
};

export default async function ProjetsPage() {
  const { data: projects, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Erreur Projets:", error.message);
  }

  const allProjects = projects ?? [];

  return (
    <main className="relative min-h-screen bg-[#08090a] text-text-main pb-16 md:pb-20 overflow-hidden" style={{ paddingTop: "calc(5rem + env(safe-area-inset-top))" }}>
      
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute top-0 right-0 w-[300px] h-[300px] md:w-[420px] md:h-[420px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,17,17,0.05), transparent 70%)",
          }}
        />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Bouton retour */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-white/40 hover:text-[#ff1111] transition-colors duration-200 mb-6 md:mb-8"
        >
          <FiArrowLeft className="w-3.5 h-3.5" /> Retour
        </Link>

        {/* En-tête */}
        <div className="mb-8 md:mb-12">
          <span className="inline-block text-[#ff1111] text-xs font-medium tracking-[0.3em] uppercase border-b border-[#ff1111]/20 pb-2 mb-3">
            Mes Réalisations
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            <span className="text-white">Tous les projets</span>
            <span className="text-white/20 ml-2">({allProjects.length})</span>
          </h1>
        </div>

        {/* Grille projets */}
        {allProjects.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-white/30 text-sm font-light">
              Aucun projet à afficher pour le moment.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {allProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
        
      </div>
    </main>
  );
};