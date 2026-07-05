// app/admin/page.tsx
import { supabase } from "@/app/lib/supabase";
import React from "react";
import { FiMail, FiShield, FiFolder } from "react-icons/fi";

export default async function AdminDashboard() {
  const [projectsRes, certifsRes, messagesRes] = await Promise.all([
    supabase.from("projects").select("*", { count: "exact", head: true }),
    supabase.from("certifications").select("*", { count: "exact", head: true }),
    supabase.from("messages").select("*", { count: "exact", head: true }),
  ]);

  const totalProjects = projectsRes.count || 0;
  const totalCertifs = certifsRes.count || 0;
  const totalMessages = messagesRes.count || 0;

  const stats = [
    {
      label: "Boîte de réception",
      value: totalMessages,
      hint: "Messages reçus via le site",
      icon: FiMail,
    },
    {
      label: "Validations",
      value: totalCertifs,
      hint: "Certifications enregistrées",
      icon: FiShield,
    },
    {
      label: "Portfolio",
      value: totalProjects,
      hint: "Projets publiés sur la grille",
      icon: FiFolder,
    },
  ];

  return (
    <div className="space-y-10">
      <div>
        <span className="text-xs font-mono text-[#ff1111] tracking-[0.2em] uppercase">
          [ sys.admin_panel ]
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight uppercase mt-1 text-white">
          Vue Générale
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {stats.map(({ label, value, hint, icon: Icon }) => (
          <div
            key={label}
            className="bg-[#121212] border border-white/5 hover:border-[#ff1111]/20 transition-colors duration-300 p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-white/40">
                {label}
              </span>
              <Icon className="w-4 h-4 text-white/25" />
            </div>
            <p className="text-4xl font-black text-white">{value}</p>
            <div className="text-[10px] text-white/30 tracking-wide font-light">
              {hint}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}