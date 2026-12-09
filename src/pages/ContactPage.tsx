import React, { useState, useRef } from 'react';
import { PageType } from '../types';
import {
  ArrowLeft,
  Send,
  Phone,
  Mail,
  MapPin,
  Instagram,
  Youtube,
  CheckCircle2,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import { buildPageHref } from '../utils/routing';
import {
  stripUnsafeChars,
  sanitizeFieldValue,
  isValidSafeEmail,
  sanitizeTargetDate,
  buildSafeWhatsAppUrl,
} from '../utils/security';

const FIELD_MAX_LENGTH = {
  name: 100,
  company: 120,
  email: 120,
  phone: 24,
  eventType: 80,
  participants: 6,
  preferredLocation: 120,
  targetDate: 10,
  notes: 800,
} as const;

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_ATTEMPTS = 3;

interface ContactPageProps {
  onNavigate: (page: PageType) => void;
}

type FieldErrorMap = Partial<Record<'name' | 'company' | 'email' | 'phone' | 'participants', string>>;

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrorMap>({});
  const [honeypot, setHoneypot] = useState<string>('');
  const submissionTimestampsRef = useRef<number[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    eventType: 'Corporate & Family Gathering',
    participants: '50',
    preferredLocation: 'Bogor & Puncak (atau Rekomendasi Thrive)',
    targetDate: '',
    notes: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const fieldName = e.target.name as keyof typeof formData;
    const maxLen = FIELD_MAX_LENGTH[fieldName] ?? 200;
    const cleanValue = stripUnsafeChars(e.target.value, maxLen);

    setFormError(null);
    if (fieldName in fieldErrors && fieldErrors[fieldName as keyof FieldErrorMap]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[fieldName as keyof FieldErrorMap];
        return next;
      });
    }
    setFormData((prev) => ({ ...prev, [fieldName]: cleanValue }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Silent bot-trap honeypot check
    if (honeypot.trim().length > 0) {
      setFormError('Permintaan tidak dapat diproses. Silakan muat ulang halaman dan coba lagi.');
      return;
    }

    // Client-side anti-spam rate throttle
    const now = Date.now();
    const recentSubmissions = submissionTimestampsRef.current.filter(
      (ts) => now - ts < RATE_LIMIT_WINDOW_MS
    );
    if (recentSubmissions.length >= RATE_LIMIT_MAX_ATTEMPTS) {
      setFormError(
        'Terlalu banyak percobaan pengiriman dalam waktu singkat. Mohon tunggu sekitar 1 menit sebelum mengirim kembali.'
      );
      return;
    }

    const errors: FieldErrorMap = {};

    const cleanName = sanitizeFieldValue(formData.name, FIELD_MAX_LENGTH.name);
    const cleanCompany = sanitizeFieldValue(formData.company, FIELD_MAX_LENGTH.company);
    const cleanEmail = sanitizeFieldValue(formData.email, FIELD_MAX_LENGTH.email);
    const phoneDigits = formData.phone.replace(/\D/g, '');
    const participantCount = Number(formData.participants);

    if (cleanName.length < 2) {
      errors.name = 'Isi nama lengkap minimal 2 karakter.';
    }
    if (cleanCompany.length < 2) {
      errors.company = 'Isi nama perusahaan, instansi, atau komunitas.';
    }
    if (!isValidSafeEmail(cleanEmail)) {
      errors.email = 'Format email belum valid (contoh: nama@perusahaan.com).';
    }
    if (phoneDigits.length < 9 || phoneDigits.length > 15) {
      errors.phone = 'Nomor WhatsApp harus terdiri dari 9–15 digit angka.';
    }
    if (!Number.isInteger(participantCount) || participantCount < 10 || participantCount > 50000) {
      errors.participants = 'Jumlah peserta harus antara 10 hingga 50.000 orang.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormError('Mohon periksa kolom bertanda merah sebelum melanjutkan.');
      const firstInvalidField = Object.keys(errors)[0] as keyof FieldErrorMap;
      const inputIdMap: Record<keyof FieldErrorMap, string> = {
        name: 'contact-name',
        company: 'contact-company',
        email: 'contact-email',
        phone: 'contact-phone',
        participants: 'contact-participants',
      };
      document.getElementById(inputIdMap[firstInvalidField])?.focus();
      return;
    }

    submissionTimestampsRef.current = [...recentSubmissions, now];
    setFieldErrors({});
    setFormError(null);
    setSubmitted(true);
  };

  const buildWhatsAppUrl = () => {
    const safeDate = sanitizeTargetDate(formData.targetDate) ?? 'Fleksibel / Belum Ditentukan';
    const msg = `Halo Thrive Experience, saya ingin meminta proposal resmi dengan rincian berikut:
- Nama: ${sanitizeFieldValue(formData.name, FIELD_MAX_LENGTH.name)}
- Perusahaan / Komunitas: ${sanitizeFieldValue(formData.company, FIELD_MAX_LENGTH.company)}
- Email: ${sanitizeFieldValue(formData.email, FIELD_MAX_LENGTH.email)}
- No. WhatsApp: ${sanitizeFieldValue(formData.phone, FIELD_MAX_LENGTH.phone)}
- Kategori Layanan: ${sanitizeFieldValue(formData.eventType, FIELD_MAX_LENGTH.eventType)}
- Estimasi Peserta: ${Math.min(50000, Math.max(10, Number(formData.participants) || 10))} orang
- Preferensi Lokasi: ${sanitizeFieldValue(formData.preferredLocation, FIELD_MAX_LENGTH.preferredLocation) || '-'}
- Rencana Tanggal: ${safeDate}
- Kebutuhan Khusus: ${sanitizeFieldValue(formData.notes, FIELD_MAX_LENGTH.notes) || '-'}

Mohon konfirmasi ketersediaan dan kirimkan proposal resmi. Terima kasih.`;

    return buildSafeWhatsAppUrl('6281380908800', msg);
  };

  const inputClass =
    'w-full bg-[#FAF9F6] border border-[#E5E3DC] rounded-xl px-4 py-3 text-sm text-[#111315] placeholder:text-[#787F8A] focus:outline-none focus:border-[#111315] focus:bg-white transition-colors';

  const labelClass = 'text-xs font-semibold text-[#111315] block mb-2';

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
            <span className="text-[#945600] font-semibold">Kontak &amp; Proposal</span>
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

        {/* Header */}
        <div className="py-12 border-b border-[#E5E3DC] max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#945600] mb-3">
            Konsultasi & Penawaran
          </p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#111315] tracking-[-0.02em] leading-[1.06] [text-wrap:balance]">
            Hubungi Tim Konsultan Thrive
          </h1>
          <p className="mt-4 text-[#3F444D] text-base sm:text-lg leading-[1.65]">
            Ceritakan rencana dan sasaran acara Anda. Tim kami akan menyiapkan rekomendasi konsep, opsi lokasi, serta estimasi anggaran dalam 24 jam kerja.
          </p>
        </div>

        {/* 2 Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-14">
          {/* Left Column: Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-white border border-[#0E7F4B]/40 p-8 sm:p-10 rounded-2xl text-center"
              >
                <div className="w-14 h-14 bg-[#ECFDF3] text-[#0E7F4B] rounded-xl flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="font-display font-bold text-2xl text-[#111315]">
                  Permintaan Proposal Siap Dikirim
                </h2>
                <p className="mt-3 text-[#3F444D] text-sm max-w-md mx-auto leading-relaxed">
                  Terima kasih, <strong className="text-[#111315]">{formData.name}</strong>. Klik tombol di bawah untuk meneruskan ringkasan rencana acara Anda langsung ke WhatsApp tim konsultan kami.
                </p>

                <div className="mt-8 pt-6 border-t border-[#E5E3DC] flex flex-col sm:flex-row justify-center gap-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#0E7F4B] hover:bg-[#0B663C] text-white font-display font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <span>Kirim Rincian via WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="border border-[#CFC9BC] text-[#111315] hover:bg-[#F3F1EC] font-medium text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors cursor-pointer"
                  >
                    Ubah Detail Formulir
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white border border-[#E5E3DC] p-6 sm:p-9 rounded-2xl space-y-6"
                noValidate
              >
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website-trap">Biarkan kolom ini kosong</label>
                  <input
                    id="contact-website-trap"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(stripUnsafeChars(e.target.value, 120))}
                  />
                </div>
                <div>
                  <h2 className="font-display font-bold text-2xl text-[#111315]">
                    Formulir Permintaan Proposal
                  </h2>
                  <p className="text-xs text-[#5C626D] mt-1">
                    Kolom bertanda bintang (*) wajib diisi untuk penyusunan estimasi acara.
                  </p>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-xs font-medium px-4 py-3 rounded-xl"
                  >
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className={labelClass}>
                      Nama Lengkap *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                      maxLength={FIELD_MAX_LENGTH.name}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? 'contact-name-err' : undefined}
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Budi Santoso"
                      className={`${inputClass} ${fieldErrors.name ? 'border-[#B91C1C]' : ''}`}
                    />
                    {fieldErrors.name && (
                      <p id="contact-name-err" className="mt-1.5 text-xs text-[#991B1B]">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-company" className={labelClass}>
                      Nama Perusahaan / Organisasi *
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      name="company"
                      autoComplete="organization"
                      required
                      maxLength={FIELD_MAX_LENGTH.company}
                      aria-invalid={Boolean(fieldErrors.company)}
                      aria-describedby={fieldErrors.company ? 'contact-company-err' : undefined}
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="PT Botani Seed Indonesia"
                      className={`${inputClass} ${fieldErrors.company ? 'border-[#B91C1C]' : ''}`}
                    />
                    {fieldErrors.company && (
                      <p id="contact-company-err" className="mt-1.5 text-xs text-[#991B1B]">
                        {fieldErrors.company}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-email" className={labelClass}>
                      Email Bisnis / Kantor *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      maxLength={FIELD_MAX_LENGTH.email}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'contact-email-err' : undefined}
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="budi@perusahaan.com"
                      className={`${inputClass} ${fieldErrors.email ? 'border-[#B91C1C]' : ''}`}
                    />
                    {fieldErrors.email && (
                      <p id="contact-email-err" className="mt-1.5 text-xs text-[#991B1B]">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className={labelClass}>
                      No. WhatsApp / HP *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      required
                      maxLength={FIELD_MAX_LENGTH.phone}
                      aria-invalid={Boolean(fieldErrors.phone)}
                      aria-describedby={fieldErrors.phone ? 'contact-phone-err' : undefined}
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="0812-3456-7890"
                      className={`${inputClass} ${fieldErrors.phone ? 'border-[#B91C1C]' : ''}`}
                    />
                    {fieldErrors.phone && (
                      <p id="contact-phone-err" className="mt-1.5 text-xs text-[#991B1B]">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-eventType" className={labelClass}>
                      Kategori Layanan *
                    </label>
                    <select
                      id="contact-eventType"
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="Corporate & Family Gathering">Corporate &amp; Family Gathering</option>
                      <option value="Team Building & Outbound">Team Building &amp; Outbound</option>
                      <option value="Adventure & Outdoor Expeditions">Adventure &amp; Outdoor Expeditions</option>
                      <option value="Event Management & Production">Event Management &amp; Production</option>
                      <option value="Kombinasi / Konsultasi Kustom">Kombinasi / Konsultasi Kustom</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-participants" className={labelClass}>
                      Estimasi Jumlah Peserta *
                    </label>
                    <input
                      id="contact-participants"
                      type="number"
                      name="participants"
                      required
                      min={10}
                      max={50000}
                      aria-invalid={Boolean(fieldErrors.participants)}
                      aria-describedby={fieldErrors.participants ? 'contact-participants-err' : undefined}
                      value={formData.participants}
                      onChange={handleChange}
                      placeholder="Contoh: 75"
                      className={`${inputClass} font-mono ${fieldErrors.participants ? 'border-[#B91C1C]' : ''}`}
                    />
                    {fieldErrors.participants && (
                      <p id="contact-participants-err" className="mt-1.5 text-xs text-[#991B1B]">
                        {fieldErrors.participants}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-location" className={labelClass}>
                      Preferensi Lokasi / Kawasan
                    </label>
                    <input
                      id="contact-location"
                      type="text"
                      name="preferredLocation"
                      maxLength={FIELD_MAX_LENGTH.preferredLocation}
                      value={formData.preferredLocation}
                      onChange={handleChange}
                      placeholder="Contoh: Bogor / Puncak / Bandung"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-date" className={labelClass}>
                      Perkiraan Tanggal Acara
                    </label>
                    <input
                      id="contact-date"
                      type="date"
                      name="targetDate"
                      value={formData.targetDate}
                      onChange={handleChange}
                      className={`${inputClass} cursor-pointer`}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-notes" className={labelClass}>
                    Catatan Kebutuhan Khusus
                  </label>
                  <textarea
                    id="contact-notes"
                    name="notes"
                    rows={4}
                    maxLength={FIELD_MAX_LENGTH.notes}
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Ceritakan tema, kisaran anggaran, atau aktivitas spesifik yang diinginkan..."
                    className={inputClass}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#F5B700] hover:bg-[#E0A500] text-[#111315] font-display font-semibold text-sm py-3.5 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Siapkan Permintaan Proposal</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Office Address & Contacts */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E5E3DC] p-7 rounded-2xl">
              <h2 className="font-display font-bold text-xl text-[#111315] mb-6">
                Kantor Operasional & Kontak
              </h2>

              <div className="space-y-5 text-sm text-[#3F444D]">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#FEF7E0] text-[#945600] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-semibold text-[#111315] block">Kantor Operasional</span>
                    <span>Bogor, Jawa Barat — Indonesia</span>
                    <p className="text-xs text-[#5C626D] mt-1">
                      Melayani Jabodetabek, Jawa Barat, dan kota-kota lain di seluruh Indonesia.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#ECFDF3] text-[#0E7F4B] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-semibold text-[#111315] block">WhatsApp & Telepon</span>
                    <div className="flex flex-col gap-1 mt-1 font-mono text-[13px]">
                      <a
                        href={buildSafeWhatsAppUrl('6281380908800')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#945600] hover:underline font-semibold"
                      >
                        0813-8090-8800 (Admin 1)
                      </a>
                      <a
                        href={buildSafeWhatsAppUrl('6285811746071')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#945600] hover:underline font-semibold"
                      >
                        0858-1174-6071 (Admin 2)
                      </a>
                    </div>
                    <p className="text-xs text-[#5C626D] mt-1">
                      Senin – Minggu, 08.00 – 22.00 WIB
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#F3F1EC] text-[#111315] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-semibold text-[#111315] block">Email Resmi</span>
                    <a
                      href="mailto:Hi@thrivexps.com"
                      className="text-[#945600] hover:underline font-medium"
                    >
                      Hi@thrivexps.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#F3F1EC] text-[#111315] flex items-center justify-center shrink-0">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-semibold text-[#111315] block">Instagram</span>
                    <a
                      href="https://instagram.com/thriveexperience.eo"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#945600] hover:underline font-medium"
                    >
                      @thriveexperience.eo
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#F3F1EC] text-[#111315] flex items-center justify-center shrink-0">
                    <Youtube className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-semibold text-[#111315] block">YouTube</span>
                    <a
                      href="https://www.youtube.com/@thriveexperience_eo"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#945600] hover:underline font-medium"
                    >
                      @thriveexperience_eo
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#F3F1EC] text-[#111315] flex items-center justify-center shrink-0">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4 h-4"
                    >
                      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                    </svg>
                  </div>
                  <div>
                    <span className="font-semibold text-[#111315] block">TikTok</span>
                    <a
                      href="https://www.tiktok.com/@thriveexperiencee"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#945600] hover:underline font-medium"
                    >
                      @thriveexperiencee
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#FEF7E0] border border-[#F5B700]/40 p-6 rounded-2xl">
              <div className="flex items-center gap-2.5 mb-2">
                <Clock className="w-4 h-4 text-[#945600]" />
                <span className="font-display font-bold text-sm text-[#111315]">
                  Komitmen Respon 24 Jam Kerja
                </span>
              </div>
              <p className="text-xs text-[#3F444D] leading-relaxed">
                Proposal resmi beserta simulasi konsep dan estimasi biaya transparan akan dikirimkan melalui email dan WhatsApp dalam 24 jam kerja.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
