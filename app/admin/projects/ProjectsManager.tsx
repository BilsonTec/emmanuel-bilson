// app/admin/projects/ProjectsManager.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { FiPlus, FiX } from "react-icons/fi";
import ConfirmSubmitButton from "../../components/ConfirmSubmitButton";

type Project = {
  id: string;
  title: string;
  description: string;
  tech_stack: string[] | null;
  image_url: string | null;
  github_url: string | null;
};

export default function ProjectsManager({
  projects,
  hasError,
  addProject,
  deleteProject,
}: {
  projects: Project[];
  hasError: boolean;
  addProject: (formData: FormData) => Promise<void>;
  deleteProject: (formData: FormData) => Promise<void>;
}) {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex items-start sm:items-center justify-between gap-4 flex-wrap">
        <div>
          <span className="text-xs font-mono text-[#ff1111] tracking-[0.2em] uppercase">
            [ sys.projects_manager ]
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight uppercase mt-1 text-white">
            Gestion du Portfolio
          </h1>
        </div>

        <button
          onClick={() => setIsFormOpen((v) => !v)}
          className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-white bg-[#ff1111] hover:bg-[#d90e0e] px-5 py-3 transition-colors"
        >
          {isFormOpen ? (
            <>
              <FiX className="w-4 h-4" /> Fermer
            </>
          ) : (
            <>
              <FiPlus className="w-4 h-4" /> Nouveau projet
            </>
          )}
        </button>
      </div>

      {/* Formulaire — replié par défaut, c'est ce qui évite le long scroll
          avant d'atteindre la liste sur mobile. */}
      {isFormOpen && (
        <div className="bg-[#121212] border border-white/5 p-5 sm:p-6 space-y-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-white/60 border-b border-white/5 pb-3">
            Publier un nouveau projet
          </h3>
          <form
            action={async (formData) => {
              await addProject(formData);
              setIsFormOpen(false);
            }}
            className="space-y-4"
          >
            <div className="space-y-1">
              <label className="text-[10px] tracking-widest uppercase text-white/40 font-semibold">
                Titre du Projet
              </label>
              <input
                type="text"
                name="title"
                required
                className="w-full bg-[#08090a] border border-white/10 px-4 py-2.5 text-sm font-light text-white focus:outline-none focus:border-[#ff1111]/50"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] tracking-widest uppercase text-white/40 font-semibold">
                Technologies (séparées par des virgules)
              </label>
              <input
                type="text"
                name="tech_stack"
                placeholder="ex: Arch Linux, Bash, C++"
                required
                className="w-full bg-[#08090a] border border-white/10 px-4 py-2.5 text-sm font-light text-white focus:outline-none focus:border-[#ff1111]/50"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] tracking-widest uppercase text-white/40 font-semibold">
                Lien GitHub (optionnel)
              </label>
              <input
                type="url"
                name="github_url"
                className="w-full bg-[#08090a] border border-white/10 px-4 py-2.5 text-sm font-light text-white focus:outline-none focus:border-[#ff1111]/50"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] tracking-widest uppercase text-white/40 font-semibold">
                Capture / illustration du projet
              </label>
              <input
                type="file"
                name="image_file"
                accept="image/*"
                className="w-full bg-[#08090a] border border-white/10 px-3 py-2 text-xs sm:text-sm font-light text-white/60 file:mr-3 file:py-1 file:px-3 file:border-0 file:text-xs file:font-mono file:uppercase file:bg-white/5 file:text-white file:hover:bg-white/10 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] tracking-widest uppercase text-white/40 font-semibold">
                Description du projet
              </label>
              <textarea
                name="description"
                rows={4}
                required
                className="w-full bg-[#08090a] border border-white/10 px-4 py-2.5 text-sm font-light text-white focus:outline-none focus:border-[#ff1111]/50 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#ff1111] hover:bg-[#d90e0e] text-white font-medium tracking-wider text-xs uppercase py-3 transition-colors"
            >
              Déployer sur le Portfolio
            </button>
          </form>
        </div>
      )}

      {/* Grille compacte avec vignette photo — plus de longue liste de texte */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-white/60 border-b border-white/5 pb-3 mb-5">
          Projets en ligne ({projects.length})
        </h3>

        {hasError ? (
          <p className="text-red-500 font-mono text-xs">[ Erreur de chargement ]</p>
        ) : projects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="bg-[#121212] border border-white/5 overflow-hidden flex flex-col"
              >
                <div className="relative h-32 flex-shrink-0 bg-[#08090a]">
                  {proj.image_url ? (
                    <Image
                      src={proj.image_url}
                      alt={proj.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-mono text-white/20 tracking-widest uppercase">
                        Pas d&apos;image
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-4 space-y-3 flex flex-col flex-1 justify-between">
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wide truncate">
                      {proj.title}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.tech_stack?.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="text-[9px] font-mono bg-white/5 text-white/50 px-2 py-0.5 border border-white/5"
                        >
                          {tech}
                        </span>
                      ))}
                      {proj.tech_stack && proj.tech_stack.length > 3 && (
                        <span className="text-[9px] font-mono text-white/30 px-1 py-0.5">
                          +{proj.tech_stack.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  <form action={deleteProject}>
                    <input type="hidden" name="id" value={proj.id} />
                    <ConfirmSubmitButton
                      label="[ SUPPRIMER ]"
                      confirmText={`Supprimer définitivement "${proj.title}" ?`}
                      className="w-full text-xs font-mono text-white/40 hover:text-[#ff1111] border border-white/10 hover:border-[#ff1111]/30 px-3 py-1.5 transition-all"
                    />
                  </form>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-white/20 font-mono text-xs tracking-wider py-10 text-center border border-white/5 bg-[#121212]">
            [ Aucun projet dans le portfolio ]
          </p>
        )}
      </div>
    </div>
  );
}