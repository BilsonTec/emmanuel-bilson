// app/components/ProjectCard.tsx
import Image from "next/image";
import { FiGithub, FiExternalLink } from "react-icons/fi";

export type Project = {
  id: string;
  title: string;
  description: string;
  long_description: string | null;
  tech_stack: string[];
  image_url: string | null;
  github_url: string | null;
  live_url: string | null;
  created_at: string;
};

export default function ProjectCard({ project }: { project: Project }) {
  // Fallback derived from the project's own title — never a static asset —
  // in case image_url hasn't been set for that row yet.
  const monogram = project.title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div className="group bg-[#121212] border border-white/5 hover:border-[#ff1111]/30 hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Image band — a fixed pixel height instead of aspect-video. This is
          both more compact on wide desktop cards (aspect-video was making
          the image alone ~340px tall) and more reliably rendered on mobile
          than an aspect-ratio box nested in grid/flex. */}
      <div className="relative h-44 sm:h-48 md:h-44 lg:h-48 overflow-hidden flex-shrink-0">
        {project.image_url ? (
          <Image
            src={project.image_url}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#1a1b1c] to-[#0a0b0c]">
            <span className="text-5xl font-black tracking-tighter text-[#ff1111]/25">
              {monogram}
            </span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
          <h3 className="text-base md:text-lg font-bold uppercase tracking-wide text-white group-hover:text-[#ff1111] transition-colors duration-300 line-clamp-1">
            {project.title}
          </h3>
        </div>
      </div>

      {/* Content — a bit more breathing room between elements (space-y-5
          instead of 4, larger tag/link gaps) so nothing reads as cramped,
          while the shorter description (2 lines, not 3) keeps overall
          card height in check. */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-5">
        <div className="space-y-5">
          <p className="text-white/50 text-sm leading-relaxed font-light line-clamp-2">
            {project.description}
          </p>

          {project.tech_stack && project.tech_stack.length > 0 && (
            <div className="flex flex-wrap gap-2.5">
              {project.tech_stack.map((tech) => (
                <span
                  key={tech}
                  className="bg-[#08090a] text-[#ff1111] border border-[#ff1111]/20 text-[10px] font-medium tracking-widest uppercase px-2.5 py-1"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

        {(project.github_url || project.live_url) && (
          <div className="flex gap-6 pt-5 border-t border-white/5">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium tracking-widest uppercase text-white/50 hover:text-white transition-colors duration-200"
              >
                <FiGithub className="w-3.5 h-3.5" /> Code
              </a>
            )}
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium tracking-widest uppercase text-[#ff1111] hover:text-white transition-colors duration-200"
              >
                <FiExternalLink className="w-3.5 h-3.5" /> Démo
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}