// app/admin/certifications/CertificationsManager.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { FiPlus, FiX } from "react-icons/fi";
import ConfirmSubmitButton from "../../components/ConfirmSubmitButton";

type Certification = {
  id: string;
  name: string;
  issuer: string;
  issue_date: string;
  image_url: string | null;
  credential_url: string | null;
};

export default function CertificationsManager({
  certifs,
  hasError,
  addCertification,
  deleteCertification,
}: {
  certifs: Certification[];
  hasError: boolean;
  addCertification: (formData: FormData) => Promise<void>;
  deleteCertification: (formData: FormData) => Promise<void>;
}) {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex items-start sm:items-center justify-between gap-4 flex-wrap">
        <div>
          <span className="text-xs font-mono text-[#ff1111] tracking-[0.2em] uppercase">
            [ sys.certifications_manager ]
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight uppercase mt-1 text-white">
            Gestion des Certifications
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
              <FiPlus className="w-4 h-4" /> Nouveau diplôme
            </>
          )}
        </button>
      </div>

      {isFormOpen && (
        <div className="bg-[#121212] border border-white/5 p-5 sm:p-6 space-y-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-white/60 border-b border-white/5 pb-3">
            Ajouter un diplôme
          </h3>
          <form
            action={async (formData) => {
              await addCertification(formData);
              setIsFormOpen(false);
            }}
            className="space-y-4"
          >
            <div className="space-y-1">
              <label className="text-[10px] tracking-widest uppercase text-white/40 font-semibold">
                Nom de la Certification
              </label>
              <input
                type="text"
                name="name"
                required
                className="w-full bg-[#08090a] border border-white/10 px-4 py-2.5 text-sm font-light text-white focus:outline-none focus:border-[#ff1111]/50"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] tracking-widest uppercase text-white/40 font-semibold">
                Émetteur
              </label>
              <input
                type="text"
                name="issuer"
                required
                className="w-full bg-[#08090a] border border-white/10 px-4 py-2.5 text-sm font-light text-white focus:outline-none focus:border-[#ff1111]/50"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] tracking-widest uppercase text-white/40 font-semibold">
                  Date d&apos;obtention
                </label>
                <input
                  type="date"
                  name="issue_date"
                  required
                  className="w-full bg-[#08090a] border border-white/10 px-4 py-2.5 text-sm font-light text-white focus:outline-none focus:border-[#ff1111]/50"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] tracking-widest uppercase text-white/40 font-semibold">
                  URL de vérification
                </label>
                <input
                  type="url"
                  name="credential_url"
                  className="w-full bg-[#08090a] border border-white/10 px-4 py-2.5 text-sm font-light text-white focus:outline-none focus:border-[#ff1111]/50"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] tracking-widest uppercase text-white/40 font-semibold">
                Image / badge du diplôme
              </label>
              <input
                type="file"
                name="image_file"
                accept="image/*"
                className="w-full bg-[#08090a] border border-white/10 px-3 py-2 text-xs sm:text-sm font-light text-white/60 file:mr-3 file:py-1 file:px-3 file:border-0 file:text-xs file:font-mono file:uppercase file:bg-white/5 file:text-white file:hover:bg-white/10 cursor-pointer"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#ff1111] hover:bg-[#d90e0e] text-white font-medium tracking-wider text-xs uppercase py-3 transition-colors"
            >
              Enregistrer le diplôme
            </button>
          </form>
        </div>
      )}

      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-white/60 border-b border-white/5 pb-3 mb-5">
          Diplômes actifs en BDD ({certifs.length})
        </h3>

        {hasError ? (
          <p className="text-red-500 font-mono text-xs">[ Erreur de chargement ]</p>
        ) : certifs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifs.map((cert) => (
              <div
                key={cert.id}
                className="bg-[#121212] border border-white/5 p-4 flex items-center gap-4"
              >
                <div className="relative w-14 h-14 flex-shrink-0 bg-[#08090a] flex items-center justify-center overflow-hidden">
                  {cert.image_url ? (
                    <Image
                      src={cert.image_url}
                      alt={cert.name}
                      fill
                      className="object-contain p-2"
                      sizes="56px"
                    />
                  ) : (
                    <span className="text-[9px] font-mono text-white/20 text-center leading-tight px-1">
                      Sans
                      <br />
                      image
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wide truncate">
                    {cert.name}
                  </h4>
                  <p className="text-xs text-white/40 truncate">
                    {cert.issuer} •{" "}
                    <span className="font-mono text-[11px]">{cert.issue_date}</span>
                  </p>
                </div>

                <form action={deleteCertification} className="shrink-0">
                  <input type="hidden" name="id" value={cert.id} />
                  <ConfirmSubmitButton
                    label="[ SUPPR. ]"
                    confirmText={`Supprimer définitivement "${cert.name}" ?`}
                    className="text-xs font-mono text-white/30 hover:text-[#ff1111] border border-white/10 hover:border-[#ff1111]/30 px-3 py-1.5 transition-all"
                  />
                </form>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-white/20 font-mono text-xs tracking-wider py-10 text-center border border-white/5 bg-[#121212]">
            [ Aucun diplôme enregistré ]
          </p>
        )}
      </div>
    </div>
  );
}