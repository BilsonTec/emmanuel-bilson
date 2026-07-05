// app/components/Certifications.tsx
import { supabase } from "@/app/lib/supabase";
import CertificationsCarousel from "./CertificationsCarousel";

export default async function Certifications() {
  // Récupération des certifications triées de la plus récente à la plus ancienne
  // Timebox the Supabase request to avoid indefinite SSR hangs in dev
  const fetchPromise = supabase
    .from("certifications")
    .select(
      "id, name, issuer, issue_date, expiration_date, credential_id, credential_url, badge_url, image_url"
    )
    .order("issue_date", { ascending: false });

  const timeoutMs = 5000;
  const timeoutPromise = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("Supabase query timed out")), timeoutMs)
  );

  let certs: any = null;
  let error: any = null;
  try {
    // Race the query against the timeout
    // supabase returns an object { data, error }
    const result: any = await Promise.race([fetchPromise, timeoutPromise]);
    certs = result.data;
    error = result.error;
  } catch (err: any) {
    console.error("Certifications fetch error:", err?.message || err);
    // Treat as no data to avoid blocking the page
    certs = null;
    error = { message: err?.message || String(err) };
  }

  if (error) {
    console.error("Erreur Certifications:", error.message);
    return null;
  }

  // Masque la section si aucune donnée n'est présente
  if (!certs || certs.length === 0) {
    return null;
  }

  return (
    <section
      id="certifications"
      className="py-24 bg-[#121212] text-text-main border-t border-white/5"
    >
      <div className="container mx-auto px-5 sm:px-6 lg:px-8">
        {/* En-tête de section */}
        <div className="mb-16">
          <span className="inline-block text-[#ff1111] text-xs md:text-sm font-medium tracking-[0.3em] uppercase border-b border-[#ff1111]/20 pb-2">
            &gt; Validations &amp; Security
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight uppercase text-white mt-3">
            Certifications
          </h2>
        </div>

        <CertificationsCarousel certs={certs} />
      </div>
    </section>
  );
}