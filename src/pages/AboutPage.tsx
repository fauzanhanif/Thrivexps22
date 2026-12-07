import React from 'react';
import { PageType } from '../types';
import {
  ArrowLeft,
  ArrowUpRight,
  ShieldCheck,
  HeartHandshake,
  Award,
  Compass,
} from 'lucide-react';
import { ThriveLogo } from '../components/ThriveLogo';
import { Reveal } from '../components/Reveal';
import { buildPageHref } from '../utils/routing';

interface AboutPageProps {
  onNavigate: (page: PageType) => void;
}

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: 'Safety First',
    desc: 'Keselamatan adalah standar mutlak. Seluruh instruktur dan perlengkapan luar ruang mengikuti prosedur rescue terlatih.',
  },
  {
    icon: Compass,
    title: 'Creativity',
    desc: 'Menghindari konsep seremonial yang monoton. Kami meracik skenario interaksi yang segar sesuai karakter audiens.',
  },
  {
    icon: HeartHandshake,
    title: 'Total Empathy',
    desc: 'Mendengarkan kebutuhan panitia internal dan menyelaraskan ekspektasi anggaran dengan eksekusi yang tertib.',
  },
  {
    icon: Award,
    title: 'Accountability',
    desc: 'Transparansi penawaran biaya sejak awal tanpa biaya tersembunyi, tepat waktu hingga serah terima dokumentasi.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111315] pt-24 sm:pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center justify-between pb-6 border-b border-[#E5E3DC] text-xs font-mono text-[#5C626D]"
        >
          <div className="flex items-center gap-2">
            <a
              href={buildPageHref('home')}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate('home');
              }}
              className="hover:text-[#945600] transition-colors cursor-pointer"
            >
              Beranda
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#945600] font-semibold">Tentang Kami</span>
          </div>

          <a
            href={buildPageHref('home')}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigate('home');
            }}
            className="inline-flex items-center gap-1.5 text-[#3F444D] hover:text-[#111315] transition-colors font-medium cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali</span>
          </a>
        </nav>

        {/* Brand Identity Hero */}
        <div className="py-14 sm:py-16 border-b border-[#E5E3DC]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#945600] mb-4">
                Profil & Nilai Perusahaan
              </p>
              <h1 className="font-display font-bold text-4xl sm:text-6xl text-[#111315] tracking-[-0.02em] leading-[1.04] [text-wrap:balance]">
                Thrive Berarti Bertumbuh Bersama<span className="text-[#945600]">.</span>
              </h1>
              <p className="mt-6 text-[#3F444D] text-base sm:text-lg leading-[1.65] max-w-[58ch]">
                Thrive Experience adalah Event Organizer dan pengelola pengalaman tim yang berbasis di Bogor, Jawa Barat. Kami merancang kegiatan gathering, outbound edukasi, serta ekspedisi luar ruang yang memperkuat kepercayaan dan sinergi organisasi.
              </p>

              <div className="mt-8 p-6 bg-white border border-[#E5E3DC] rounded-2xl">
                <span className="text-xs font-mono uppercase tracking-[0.12em] text-[#945600] font-semibold block mb-1.5">
                  Filosofi & Tagline Resmi
                </span>
                <div className="font-display text-base sm:text-lg font-bold tracking-[0.16em] text-[#111315] uppercase flex flex-wrap items-center gap-2">
                  <span>Create</span>
                  <span aria-hidden="true" className="text-[#945600]">·</span>
                  <span>Connect</span>
                  <span aria-hidden="true" className="text-[#945600]">·</span>
                  <span>Grow</span>
                </div>
                <p className="text-xs text-[#5C626D] mt-2 leading-relaxed">
                  <strong className="text-[#111315]">Create:</strong> Konsep orisinil yang relevan.{' '}
                  <strong className="text-[#111315]">Connect:</strong> Mempererat ikatan antarpeserta.{' '}
                  <strong className="text-[#111315]">Grow:</strong> Mendorong ketangguhan dan kinerja tim.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="bg-white border border-[#E5E3DC] p-8 sm:p-10 rounded-2xl w-full max-w-sm flex flex-col items-center">
                <ThriveLogo variant="full" />
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="py-16 sm:py-20 border-b border-[#E5E3DC]">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#945600] mb-3">
              Prinsip Kerja
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#111315] tracking-[-0.02em]">
              Pilar Nilai Layanan Thrive
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <Reveal key={val.title} delay={idx * 60}>
                  <div className="bg-white border border-[#E5E3DC] p-6 rounded-2xl h-full">
                    <div className="flex items-center justify-between mb-5">
                      <Icon className="w-6 h-6 text-[#945600]" />
                      <span className="font-mono text-xs text-[#5C626D]">0{idx + 1}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#111315] mb-2">
                      {val.title}
                    </h3>
                    <p className="text-sm text-[#3F444D] leading-[1.6]">{val.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Closing CTA */}
        <div className="pt-16 text-center max-w-2xl mx-auto">
          <h2 className="font-display font-bold text-3xl text-[#111315] tracking-[-0.02em] [text-wrap:balance]">
            Ingin Berdiskusi Mengenai Rencana Acara Anda?
          </h2>
          <p className="mt-4 text-[#3F444D] text-sm sm:text-base leading-relaxed">
            Tim konsultan Thrive siap berdiskusi langsung di kantor Anda maupun secara daring untuk menyusun konsep dan rancangan anggaran terbaik.
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href={buildPageHref('contact')}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate('contact');
              }}
              className="bg-[#F5B700] hover:bg-[#E0A500] text-[#111315] font-display font-semibold text-sm px-7 py-3.5 rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Minta Proposal Acara</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
