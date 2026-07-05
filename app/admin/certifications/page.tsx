// app/admin/certifications/page.tsx
import { supabase } from "@/app/lib/supabase";
import { revalidatePath } from "next/cache";
import CertificationsManager from "./CertificationsManager";

export default async function AdminCertifications() {
  const { data: certifs, error } = await supabase
    .from("certifications")
    .select("*")
    .order("issue_date", { ascending: false });

  async function addCertification(formData: FormData) {
    "use server";

    const name = formData.get("name") as string;
    const issuer = formData.get("issuer") as string;
    const issue_date = formData.get("issue_date") as string;
    const credential_url = (formData.get("credential_url") as string) || null;
    const imageFile = formData.get("image_file") as File;

    if (!name || !issuer || !issue_date) return;

    let image_url = null;

    if (imageFile && imageFile.size > 0) {
      const fileName = `${Date.now()}-${imageFile.name.replace(/\s+/g, "-")}`;

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("certification-badges")
        .upload(fileName, imageFile, { cacheControl: "3600", upsert: false });

      if (uploadError) {
        console.error("Erreur Upload Image:", uploadError.message);
      } else if (uploadData) {
        const { data: publicUrlData } = supabase.storage
          .from("certification-badges")
          .getPublicUrl(fileName);
        image_url = publicUrlData.publicUrl;
      }
    }

    const { error: insertError } = await supabase.from("certifications").insert([
      { name, issuer, issue_date, credential_url, image_url },
    ]);

    if (insertError) {
      console.error("Erreur Insert Certification:", insertError.message);
    }

    revalidatePath("/admin/certifications");
    revalidatePath("/");
  }

  async function deleteCertification(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;

    const { data, error: deleteError } = await supabase
      .from("certifications")
      .delete()
      .eq("id", id)
      .select();

    if (deleteError) {
      console.error("Erreur Suppression Certification:", deleteError.message);
    } else if (!data || data.length === 0) {
      console.error(
        "Suppression Certification : aucune ligne supprimée — vérifie la policy RLS DELETE sur la table 'certifications' pour le rôle utilisé par la clé Supabase (anon)."
      );
    }

    revalidatePath("/admin/certifications");
    revalidatePath("/");
  }

  return (
    <CertificationsManager
      certifs={certifs ?? []}
      hasError={!!error}
      addCertification={addCertification}
      deleteCertification={deleteCertification}
    />
  );
}