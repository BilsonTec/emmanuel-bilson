// app/admin/projects/page.tsx
import { supabase } from "@/app/lib/supabase";
import { revalidatePath } from "next/cache";
import ProjectsManager from "./ProjectsManager";

export default async function AdminProjects() {
  const { data: projects, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });

  async function addProject(formData: FormData) {
    "use server";

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const techInput = formData.get("tech_stack") as string;
    const github_url = (formData.get("github_url") as string) || null;
    const imageFile = formData.get("image_file") as File;

    if (!title || !description) return;

    const tech_stack = techInput
      ? techInput.split(",").map((tech) => tech.trim()).filter((tech) => tech !== "")
      : [];

    let image_url = null;

    if (imageFile && imageFile.size > 0) {
      const fileName = `${Date.now()}-${imageFile.name.replace(/\s+/g, "-")}`;

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("project-images")
        .upload(fileName, imageFile, { cacheControl: "3600", upsert: false });

      if (uploadError) {
        console.error("Erreur Upload Projet Image:", uploadError.message);
      } else if (uploadData) {
        const { data: publicUrlData } = supabase.storage
          .from("project-images")
          .getPublicUrl(fileName);
        image_url = publicUrlData.publicUrl;
      }
    }

    const { error: insertError } = await supabase.from("projects").insert([
      { title, description, tech_stack, github_url, image_url },
    ]);

    if (insertError) {
      console.error("Erreur Insert Projet:", insertError.message);
    }

    revalidatePath("/admin/projects");
    revalidatePath("/");
  }

  async function deleteProject(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;

    // .select() forces Supabase to return the deleted row(s). If RLS
    // silently blocks the delete, `data` comes back empty even though
    // `error` is null — this is the exact failure mode that made the
    // button look like it "does nothing".
    const { data, error: deleteError } = await supabase
      .from("projects")
      .delete()
      .eq("id", id)
      .select();

    if (deleteError) {
      console.error("Erreur Suppression Projet:", deleteError.message);
    } else if (!data || data.length === 0) {
      console.error(
        "Suppression Projet : aucune ligne supprimée — vérifie la policy RLS DELETE sur la table 'projects' pour le rôle utilisé par la clé Supabase (anon)."
      );
    }

    revalidatePath("/admin/projects");
    revalidatePath("/");
  }

  return (
    <ProjectsManager
      projects={projects ?? []}
      hasError={!!error}
      addProject={addProject}
      deleteProject={deleteProject}
    />
  );
}