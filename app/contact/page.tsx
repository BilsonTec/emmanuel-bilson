/* eslint-disable react/no-unescaped-entities */
// app/contact/page.tsx
"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    // C'est ici que tu pourras connecter ton API ou une Server Action Supabase plus tard
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-[#08090a] text-white flex flex-col justify-between">
      
      {/* Bouton Retour Accueil */}
      <div className="container mx-auto px-5 sm:px-6 lg:px-8 pt-8">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-white/40 hover:text-[#ff1111] transition-colors duration-200"
        >
          <span>←</span> Retour au Portfolio
        </Link>
      </div>

      {/* Corps Principal */}
      <div className="container mx-auto px-5 sm:px-6 lg:px-8 py-16 flex-grow flex items-center">
        <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          {/* CÔTÉ GAUCHE : Infos de connexion directe (4 colonnes) */}
          <div className="md:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="inline-block text-[#ff1111] text-xs font-medium tracking-[0.3em] uppercase border-b border-[#ff1111]/20 pb-2">
                &gt; Get In Touch
              </span>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight uppercase">
                Contact<span className="text-[#ff1111]">.</span>
              </h1>
            </div>
            
            <p className="text-white/40 text-sm leading-relaxed font-light max-w-sm">
              Tu as une question technique, une opportunité ou un projet d'infrastructure à structurer ? Laisse un message ou utilise les canaux directs ci-dessous.
            </p>

            <div className="space-y-4 pt-4">
              <div className="border-l-2 border-[#ff1111]/30 pl-4">
                <p className="text-white/30 text-[10px] tracking-widest uppercase font-medium">Localisation</p>
                <p className="text-sm font-light text-white/80">Abidjan, Côte d'Ivoire</p>
              </div>
              
              <div className="border-l-2 border-[#ff1111]/30 pl-4">
                <p className="text-white/30 text-[10px] tracking-widest uppercase font-medium">Direct Line</p>
                <a 
                  href="https://wa.me/225XXXXXXXX" // Mets ton WhatsApp ici
                  target="_blank"
                  rel="noopener noreferrer" 
                  className="text-sm font-light text-white/80 hover:text-[#ff1111] transition-colors"
                >
                  Message via WhatsApp →
                </a>
              </div>
            </div>
          </div>

          {/* CÔTÉ DROIT : Formulaire minimaliste (7 colonnes) */}
          <form onSubmit={handleSubmit} className="md:col-span-7 bg-[#121212] border border-white/5 p-8 space-y-6 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] tracking-widest uppercase font-semibold text-white/50">Nom complet</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#08090a] border border-white/10 px-4 py-3 text-sm font-light text-white focus:outline-none focus:border-[#ff1111]/50 transition-colors" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] tracking-widest uppercase font-semibold text-white/50">Adresse Email</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#08090a] border border-white/10 px-4 py-3 text-sm font-light text-white focus:outline-none focus:border-[#ff1111]/50 transition-colors" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] tracking-widest uppercase font-semibold text-white/50">Votre Message</label>
              <textarea 
                rows={5}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-[#08090a] border border-white/10 px-4 py-3 text-sm font-light text-white focus:outline-none focus:border-[#ff1111]/50 transition-colors resize-none"
              />
            </div>

            <div className="pt-2">
              <button 
                type="submit"
                disabled={status === 'loading'}
                className="w-full sm:w-auto bg-[#ff1111] hover:bg-[#d90e0e] text-white font-medium tracking-wider text-xs uppercase px-8 py-4 transition-colors duration-200 disabled:opacity-50"
              >
                {status === 'loading' ? 'Envoi en cours...' : 'Envoyer le Message'}
              </button>
            </div>

            {/* Notification de statut */}
            {status === 'success' && (
              <p className="text-emerald-400 text-xs font-medium tracking-wide pt-2">
                ✓ Message simulé avec succès ! Ton interface est prête à être connectée.
              </p>
            )}
          </form>

        </div>
      </div>

      {/* Petit copyright de bas de page pour fermer la vue propre */}
      <div className="border-t border-white/5 py-6 text-center text-white/20 text-[10px] tracking-widest uppercase">
        © 2026 BILSON. Tous droits réservés.
      </div>

    </main>
  );
}