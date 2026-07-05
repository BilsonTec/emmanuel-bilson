// app/login/page.tsx
"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserClient } from '@supabase/ssr';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  );

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setErrorMsg("Accès refusé. Identifiants non reconnus.");
      setLoading(false);
    } else {
      // Connexion réussie -> Redirection forcée vers l'administration
      router.push('/admin');
      router.refresh();
    }
  };

  return (
    <main className="min-h-screen bg-[#08090a] text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-[#121212] border border-white/5 p-8 space-y-6">
        
        <div className="space-y-2 text-center">
          <span className="text-xs font-mono text-[#ff1111] tracking-[0.3em] uppercase">[ security_gateway ]</span>
          <h1 className="text-2xl font-bold tracking-tight uppercase">Connexion Admin</h1>
        </div>

        {errorMsg && (
          <div className="bg-[#ff1111]/10 border border-[#ff1111]/20 text-[#ff1111] text-xs font-mono px-4 py-3 text-center">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] tracking-widest uppercase text-white/50 font-semibold">Identifiant Root (Email)</label>
            <input 
              type="email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#08090a] border border-white/10 px-4 py-3 text-sm font-light text-white focus:outline-none focus:border-[#ff1111]/50 transition-colors" 
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] tracking-widest uppercase text-white/50 font-semibold">Mot de passe</label>
            <input 
              type="password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#08090a] border border-white/10 px-4 py-3 text-sm font-light text-white focus:outline-none focus:border-[#ff1111]/50 transition-colors" 
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#ff1111] hover:bg-[#d90e0e] text-white font-medium tracking-wider text-xs uppercase py-4 transition-colors disabled:opacity-50"
          >
            {loading ? 'Authentification...' : 'Ouvrir la session'}
          </button>
        </form>

      </div>
    </main>
  );
}