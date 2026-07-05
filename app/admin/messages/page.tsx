// app/admin/messages/page.tsx
import React from "react";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { FiSend } from "react-icons/fi";

export default async function AdminMessages() {
  const cookieStore = await cookies();

  // Initialisation du client SSR moderne officiel
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll().map(({ name, value }) => ({ name, value }));
        },
      },
    }
  );

  // Récupération des messages authentifiés grâce aux cookies
  const { data: messages, error } = await supabase
    .from("messages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Erreur Messages:", error.message);
    return (
      <div className="space-y-4 p-6">
        <span className="text-xs font-mono text-[#ff1111] uppercase">[ sys.err_log ]</span>
        <div className="text-red-500 bg-red-500/5 border border-red-500/10 font-mono text-xs p-4">
          Erreur système : {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div>
        <span className="text-xs font-mono text-[#ff1111] tracking-[0.2em] uppercase">
          [ sys.messages_pool ]
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight uppercase mt-1 text-white">
          Boîte de réception
        </h1>
      </div>

      <div className="bg-[#121212] border border-white/5 overflow-hidden">
        {messages && messages.length > 0 ? (
          <div className="divide-y divide-white/5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`p-5 sm:p-6 space-y-4 hover:bg-white/[0.01] transition-colors ${
                  !msg.is_read ? "border-l-2 border-[#ff1111]" : ""
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-1">
                    <span className="text-sm font-bold uppercase tracking-wide text-white">
                      {msg.name}
                    </span>
                    <span className="text-xs text-white/40 block break-all">
                      &lt;{msg.email}&gt;
                    </span>
                  </div>
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span
                      className={`text-[9px] font-mono tracking-widest uppercase px-2 py-0.5 ${
                        msg.is_read
                          ? "bg-white/5 text-white/40 border border-white/10"
                          : "bg-[#ff1111]/10 text-[#ff1111] border border-[#ff1111]/20"
                      }`}
                    >
                      {msg.is_read ? "ARCHIVÉ" : "NOUVEAU"}
                    </span>
                    <span className="text-xs text-white/30 font-mono">
                      {new Date(msg.created_at).toLocaleDateString("fr-FR", {
                        day: "2-digit",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>

                <p className="text-white/70 text-sm leading-relaxed font-light whitespace-pre-line bg-[#08090a] p-4 border border-white/5">
                  {msg.message}
                </p>

                <div className="flex items-center gap-2 pt-1">
                  <a
                    href={`mailto:${msg.email}`}
                    className="inline-flex items-center gap-1.5 text-[10px] tracking-widest uppercase font-semibold text-white/40 hover:text-white transition-colors"
                  >
                    <FiSend className="w-3 h-3" /> Répondre par mail
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center text-white/30 font-mono text-xs tracking-wider">
            [ Aucun log de message trouvé en base de données ou accès RLS restreint ]
          </div>
        )}
      </div>
    </div>
  );
}