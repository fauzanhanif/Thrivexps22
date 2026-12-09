import { PageType } from '../types';
import { SERVICE_DETAILS } from '../data/thriveData';
import { buildAbsolutePageUrl } from './routing';

interface RouteSeoMeta {
  title: string;
  description: string;
  imageRelativePath: string;
}

const ROUTE_SEO_META: Record<PageType, RouteSeoMeta> = {
  home: {
    title: 'THRIVE EXPERIENCE | Event Organizer & Team Building',
    description:
      'Thrive Experience adalah Event Organizer di Bogor melayani corporate gathering, team building, outbound, dan adventure di seluruh Indonesia.',
    imageRelativePath: 'media/events/bs-photo-2.jpg',
  },
  services: {
    title: 'Layanan EO, Gathering & Outbound | THRIVE EXPERIENCE',
    description:
      'Jelajahi 4 layanan utama Thrive Experience: Corporate Gathering, Team Building Outbound, Adventure Expedition, dan Event Production.',
    imageRelativePath: 'media/events/bs-photo-2.jpg',
  },
  'service-gathering': {
    title: 'Corporate & Family Gathering | THRIVE EXPERIENCE',
    description:
      'Paket Corporate dan Family Gathering terencana lengkap dengan konsep acara, fasilitator, akomodasi resort, dan dokumentasi resmi.',
    imageRelativePath: 'media/events/bs-photo-2.jpg',
  },
  'service-teambuilding': {
    title: 'Team Building & Outbound Training | THRIVE EXPERIENCE',
    description:
      'Program Team Building dan Outbound Training di Bogor & seluruh Indonesia dengan fasilitator BNSP serta evaluasi dinamika tim.',
    imageRelativePath: 'media/events/wa-photo-5.jpg',
  },
  'service-adventure': {
    title: 'Adventure & Outdoor Expeditions | THRIVE EXPERIENCE',
    description:
      'Paket arung jeram, 4x4 offroad safari, paintball, dan wisata bahari pulau dengan prosedur keselamatan standar rescue.',
    imageRelativePath: 'media/events/wa-photo-2.jpg',
  },
  'service-production': {
    title: 'Event Management & Production | THRIVE EXPERIENCE',
    description:
      'Layanan manajemen acara, tata panggung, audio visual, LED screen, MC profesional, dan koordinasi kru lapangan yang siap melayani acara MICE perusahaan Anda.',
    imageRelativePath: 'media/events/wa-vid-11.jpg',
  },
  about: {
    title: 'Tentang Kami & Pilar Nilai | THRIVE EXPERIENCE',
    description:
      'Kenali filosofi Create, Connect, Grow serta prinsip keselamatan, empati, kreativitas, dan akuntabilitas dari Thrive Experience.',
    imageRelativePath: 'thrive-logo.jpg',
  },
  portfolio: {
    title: 'Portofolio Proyek & Klien | THRIVE EXPERIENCE',
    description:
      'Rekam jejak pelaksanaan gathering, outbound, dan wisata bahari Thrive Experience bersama PT Botani Seed, Nurul Anwar, dan Jahe Cantai.',
    imageRelativePath: 'media/events/na-photo-3.jpg',
  },
  gallery: {
    title: 'Galeri Foto & Video Kegiatan | THRIVE EXPERIENCE',
    description:
      'Arsip dokumentasi foto dan video resmi kegiatan corporate outing, outbound kepemimpinan, serta adventure bersama Thrive Experience.',
    imageRelativePath: 'media/events/wa-photo-4.jpg',
  },
  contact: {
    title: 'Minta Proposal & Konsultasi | THRIVE EXPERIENCE',
    description:
      'Hubungi tim konsultan Thrive Experience via WhatsApp atau formulir proposal untuk menyusun konsep dan estimasi acara dalam 24 jam.',
    imageRelativePath: 'media/events/bs-photo-1.jpg',
  },
};

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonicalLink(url: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function resolveAbsoluteAssetUrl(relativePath: string): string {
  const baseUrl = import.meta.env.BASE_URL || './';
  const resolved = new URL(
    relativePath.replace(/^\/+/, ''),
    new URL(baseUrl, window.location.href)
  );
  return resolved.toString();
}

function buildStructuredData(page: PageType, canonicalUrl: string, imageUrl: string) {
  const baseOrg = {
    '@type': 'ProfessionalService',
    '@id': `${window.location.origin}/#organization`,
    name: 'THRIVE EXPERIENCE',
    slogan: 'CREATE • CONNECT • GROW',
    url: buildAbsolutePageUrl('home'),
    image: imageUrl,
    email: 'Hi@thrivexps.com',
    telephone: '+62-813-8090-8800',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+62-813-8090-8800',
        contactType: 'customer service',
        availableLanguage: ['Indonesian', 'English'],
      },
      {
        '@type': 'ContactPoint',
        telephone: '+62-858-1174-6071',
        contactType: 'sales',
        availableLanguage: ['Indonesian', 'English'],
      },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bogor',
      addressRegion: 'Jawa Barat',
      addressCountry: 'ID',
    },
    areaServed: ['Bogor', 'Jabodetabek', 'Jawa Barat', 'Indonesia'],
    sameAs: [
      'https://instagram.com/thriveexperience.eo',
      'https://www.youtube.com/@thriveexperience_eo',
      'https://www.tiktok.com/@thriveexperiencee',
    ],
  };

  const graph: Record<string, unknown>[] = [baseOrg];

  if (page !== 'home') {
    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Beranda',
        item: buildAbsolutePageUrl('home'),
      },
    ];

    if (page.startsWith('service-') && SERVICE_DETAILS[page]) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: 'Layanan',
        item: buildAbsolutePageUrl('services'),
      });
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 3,
        name: SERVICE_DETAILS[page].category,
        item: canonicalUrl,
      });

      const service = SERVICE_DETAILS[page];
      graph.push({
        '@type': 'Service',
        name: service.title,
        serviceType: service.category,
        description: service.description,
        provider: { '@id': `${window.location.origin}/#organization` },
        areaServed: 'Indonesia',
        url: canonicalUrl,
      });

      if (service.faqs.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          mainEntity: service.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.a,
            },
          })),
        });
      }
    } else {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: ROUTE_SEO_META[page].title.split('|')[0].trim(),
        item: canonicalUrl,
      });
    }

    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function applyRouteSeo(page: PageType): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const meta = ROUTE_SEO_META[page] || ROUTE_SEO_META.home;
  const canonicalUrl = buildAbsolutePageUrl(page);
  const imageUrl = resolveAbsoluteAssetUrl(meta.imageRelativePath);

  document.title = meta.title;
  setCanonicalLink(canonicalUrl);

  setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMetaTag('meta[property="og:image"]', 'property', 'og:image', imageUrl);

  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
  setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);

  let jsonLdScript = document.head.querySelector<HTMLScriptElement>('#thrive-jsonld');
  if (!jsonLdScript) {
    jsonLdScript = document.createElement('script');
    jsonLdScript.id = 'thrive-jsonld';
    jsonLdScript.type = 'application/ld+json';
    document.head.appendChild(jsonLdScript);
  }
  const escapeMap: Record<string, string> = {
    '<': '\\u003c',
    '>': '\\u003e',
    '&': '\\u0026',
    '\u2028': '\\u2028',
    '\u2029': '\\u2029',
  };
  jsonLdScript.textContent = JSON.stringify(
    buildStructuredData(page, canonicalUrl, imageUrl)
  ).replace(/[<>&\u2028\u2029]/g, (ch) => escapeMap[ch] || ch);
}
