import React, { useState, useEffect } from 'react';
import { PageType, PortfolioProject } from '../types';
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  Users,
  Calendar,
  Sparkles,
  Play,
  X,
  Building2
} from 'lucide-react';
import { PORTFOLIO_PROJECTS, CLIENT_LOGOS } from '../data/thriveData';

interface PortfolioPageProps {
  onNavigate: (page: PageType) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onNavigate }) => {
  const [activeVideoProject, setActiveVideoProject] = useState<PortfolioProject | null>(null);

  useEffect(() => {
    if (!activeVideoProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideoProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeVideoProject]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between pb-6 border-b border-slate-200 text-xs font-mono text-slate-500">
          <div className="flex items-center gap-2">
            <button onClick={() => onNavigate('home')} className="hover:text-amber-600 transition-colors">
              Beranda
            </button>
            <span>/</span>
            <span className="text-amber-700 font-bold">Portofolio & Klien</span>
          </div>

          <button
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-amber-600 transition-colors font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Kembali
          </button>
        </div>

        {/* Hero */}
        <div className="py-16 border-b border-slate-200 max-w-4xl">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-amber-700 font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Portofolio Proyek & Mitra Resmi
          </div>
          <h1 className="font-display font-bold text-4xl sm:text-6xl text-slate-900 uppercase tracking-tight">
            Studi Kasus & Portofolio Klien
          </h1>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            Keberhasilan sebuah acara diukur dari dampak nyata yang dirasakan oleh peserta dan kelancaran koordinasi di lapangan. Berikut adalah rekam jejak proyek bersama klien dan mitra Thrive Experience.
          </p>
        </div>

        {/* Verified Clients Strip */}
        <div className="py-10 border-b border-slate-200">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-amber-700 font-bold mb-5">
            <Building2 className="w-4 h-4" />
            <span>Daftar Klien & Mitra Kegiatan</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {CLIENT_LOGOS.map((client, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200 rounded-xl px-5 py-4 flex items-center justify-between shadow-xs"
              >
                <span className="font-display font-bold text-base text-slate-900">{client}</span>
                <span className="font-mono text-xs text-slate-400 tabular-nums">0{i + 1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Project Case Studies */}
        <div className="py-14 space-y-10">
          {PORTFOLIO_PROJECTS.map((proj, idx) => (
            <div
              key={proj.id}
              className="bg-white border border-slate-200 hover:border-amber-400 rounded-2xl p-6 sm:p-8 lg:p-10 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-slate-100 pb-8 mb-6">
                {/* Project Visual Thumbnail */}
                {proj.imageUrl && (
                  <div className="lg:col-span-5">
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-900 border border-slate-200 group">
                      <img
                        src={proj.imageUrl}
                        alt={proj.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                      {proj.videoEmbedUrl && (
                        <button
                          type="button"
                          onClick={() => setActiveVideoProject(proj)}
                          className="absolute bottom-3 left-3 inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-display font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-full shadow-md transition-colors cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Putar Video Kegiatan</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}

                <div className={proj.imageUrl ? 'lg:col-span-7' : 'lg:col-span-12'}>
                  <span className="text-xs font-mono uppercase text-amber-700 font-bold tracking-wider">
                    PROYEK 0{idx + 1} · {proj.category}
                  </span>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 mt-1.5">
                    {proj.title}
                  </h2>
                  <p className="text-base font-bold text-slate-700 mt-1">{proj.client}</p>

                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-600 mt-5 pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>{proj.location}</span>
                    </div>
                    <span className="text-slate-300" aria-hidden="true">·</span>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span className="tabular-nums">{proj.participants} Peserta</span>
                    </div>
                    <span className="text-slate-300" aria-hidden="true">·</span>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span className="tabular-nums">{proj.year}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-2">
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                  <span className="text-xs uppercase font-mono text-amber-700 font-bold block mb-2">
                    Kebutuhan Klien:
                  </span>
                  <p className="text-sm text-slate-700 leading-relaxed">{proj.challenge}</p>
                </div>

                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                  <span className="text-xs uppercase font-mono text-amber-700 font-bold block mb-2">
                    Eksekusi Thrive:
                  </span>
                  <p className="text-sm text-slate-700 leading-relaxed">{proj.solution}</p>
                </div>

                <div className="bg-amber-50/70 p-6 rounded-xl border border-amber-200/60">
                  <span className="text-xs uppercase font-mono text-amber-800 font-bold block mb-2">
                    Hasil & Dokumentasi:
                  </span>
                  <p className="text-sm text-amber-950 font-medium leading-relaxed">{proj.outcome}</p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                  <span className="font-mono text-slate-400 mr-1">Deliverables:</span>
                  {proj.deliverables.map((item, i) => (
                    <span key={i} className="inline-flex items-center gap-2 font-medium text-slate-700">
                      {i > 0 && <span className="text-slate-300" aria-hidden="true">·</span>}
                      <span>{item}</span>
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('gallery')}
                    className="inline-flex items-center gap-1.5 text-xs uppercase font-display font-bold text-slate-700 hover:text-amber-700 hover:underline cursor-pointer"
                  >
                    Lihat Galeri Foto & Video
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-1.5 text-xs uppercase font-display font-bold text-amber-700 hover:text-amber-800 hover:underline cursor-pointer"
                  >
                    Konsultasikan Acara Serupa <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Player Modal */}
      {activeVideoProject && activeVideoProject.videoEmbedUrl && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideoProject.title}
          onClick={() => setActiveVideoProject(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-slate-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 text-white">
              <div className="min-w-0">
                <div className="text-[11px] text-amber-300 font-medium truncate">
                  {activeVideoProject.client} · {activeVideoProject.location}
                </div>
                <h3 className="font-display font-bold text-sm sm:text-base text-white truncate">
                  {activeVideoProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideoProject(null)}
                aria-label="Tutup pemutar video"
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-black flex items-center justify-center min-h-[300px] max-h-[78vh]">
              <div
                className={
                  activeVideoProject.videoOrientation === 'portrait'
                    ? 'h-[72vh] aspect-[9/16] max-w-full'
                    : 'w-full aspect-video max-h-[72vh]'
                }
              >
                <iframe
                  src={activeVideoProject.videoEmbedUrl}
                  title={activeVideoProject.title}
                  className="w-full h-full border-0"
                  allow="autoplay; encrypted-media; fullscreen"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
