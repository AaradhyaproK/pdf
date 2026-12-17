import Link from 'next/link';
import { ShieldCheck, Printer, FileText, UserCheck, Languages, Home } from 'lucide-react';
import type { RegionalLocale } from '@/lib/regional-pages';

const COPY = {
  hi: {
    tagline: 'सुरक्षित ब्राउज़र टूल्स',
    homeHref: '/hi',
    homeLabel: 'हिंदी होम',
    links: [
      { href: '/hi/pdf-compress-200kb', label: 'PDF 200KB' },
      { href: '/hi/ssc-photo-signature-resizer', label: 'SSC फोटो' },
      { href: '/hi/aadhaar-card-print-size', label: 'आधार प्रिंट' },
      { href: '/hi/pan-card-photo-resizer', label: 'पैन फोटो 213×213' },
    ],
    footerIntro:
      'FileZenith हिंदी संस्करण — PDF, पासपोर्ट फोटो, सिग्नेचर, आधार कार्ड प्रिंट और पैन कार्ड टूल्स सीधे आपके ब्राउज़र में बिना सर्वर अपलोड के चलते हैं।',
    privacyBadge: 'ब्राउज़र-लोकल प्रोसेसिंग • कोई अपलोड नहीं',
    col1Title: 'हिंदी सरकारी व PDF टूल्स',
    col1Links: [
      { href: '/hi', label: 'सभी हिंदी टूल्स हब →' },
      { href: '/hi/pdf-compress-200kb', label: 'PDF 200KB / 100KB कंप्रेसर' },
      { href: '/hi/ssc-photo-signature-resizer', label: 'SSC फोटो रिसाइज़र (20–50KB)' },
      { href: '/hi/rrb-railway-photo-resizer', label: 'रेलवे RRB फोटो रिसाइज़र (30–50KB)' },
      { href: '/hi/signature-resizer-10-20kb', label: 'सिग्नेचर 10–20KB रिसाइज़र' },
      { href: '/hi/aadhaar-card-print-size', label: 'आधार कार्ड प्रिंट (A4 व PVC)' },
      { href: '/hi/pan-card-photo-resizer', label: 'पैन कार्ड फोटो 213×213 px' },
      { href: '/hi/pdf-password-unlock', label: 'e-Aadhaar / बैंक PDF अनलॉक' },
    ],
    col2Title: 'मराठी व मुख्य इंग्लिश टूल्स',
    col2Links: [
      { href: '/mr', label: 'मराठी टूल्स हब (/mr) →' },
      { href: '/mr/mpsc-police-bharti-photo-resizer', label: 'MPSC व पोलीस भरती फोटो टूल' },
      { href: '/mr/satbara-utara-pdf', label: 'डिजिटल ७/१२ उतारा PDF कॉम्प्रेसर' },
      { href: '/pdf-tools', label: 'All PDF Tools (English)' },
      { href: '/image-tools', label: 'All Image Tools (English)' },
      { href: '/govt-job-tools', label: 'Govt Exam Tools Hub' },
      { href: '/csc-cyber-cafe-tools', label: 'CSC Cyber Cafe Toolkit' },
    ],
    col3Title: 'गोपनीयता, नीति व सहायता',
    col3Links: [
      { href: '/about', label: 'हमारे बारे में (About)' },
      { href: '/contact', label: 'संपर्क करें (Contact)' },
      { href: '/privacy', label: 'गोपनीयता नीति (Privacy)' },
      { href: '/security', label: 'सुरक्षा संरचना (Security)' },
      { href: '/data-processing', label: 'डेटा प्रोसेसिंग विवरण' },
      { href: '/terms', label: 'सेवा की शर्तें (Terms)' },
      { href: '/sitemap', label: 'HTML साइटमैप' },
    ],
  },
  mr: {
    tagline: 'सुरक्षित ब्राउझर टूल्स',
    homeHref: '/mr',
    homeLabel: 'मराठी होम',
    links: [
      { href: '/mr/mpsc-police-bharti-photo-resizer', label: 'MPSC / पोलीस फोटो' },
      { href: '/mr/satbara-utara-pdf', label: '७/१२ उतारा PDF' },
      { href: '/pdf/compress-to-200kb', label: 'PDF 200KB' },
      { href: '/mr/aadhaar-card-print-size', label: 'आधार प्रिंट' },
    ],
    footerIntro:
      'FileZenith मराठी विभाग — MPSC, महाराष्ट्र पोलीस भरती, महाडीबीटी, डिजिटल ७/१२ PDF कॉम्प्रेशन आणि आधार प्रिंट टूल्स थेट तुमच्या ब्राउझरमध्ये चालतात.',
    privacyBadge: 'लोकल ब्राउझर प्रोसेसिंग • अपलोड नाही',
    col1Title: 'मराठी सरकारी व PDF टूल्स',
    col1Links: [
      { href: '/mr', label: 'सर्व मराठी टूल्स हब →' },
      { href: '/mr/mpsc-police-bharti-photo-resizer', label: 'MPSC व पोलीस भरती फोटो रिसाइझर' },
      { href: '/mr/satbara-utara-pdf', label: 'डिजिटल ७/१२ व ८-अ PDF कॉम्प्रेसर' },
      { href: '/mr/aadhaar-card-print-size', label: 'आधार कार्ड प्रिंट (PVC व A4)' },
      { href: '/pdf/compress-to-200kb', label: 'PDF 200KB / 100KB लहान करा' },
      { href: '/tools/pan-card-photo-resizer', label: 'पॅन कार्ड फोटो 213×213 px' },
      { href: '/tools/signature-resizer-10-to-20kb', label: 'स्वाक्षरी 10–20KB रिसाइझर' },
    ],
    col2Title: 'हिंदी व प्रमुख इंग्लिश टूल्स',
    col2Links: [
      { href: '/hi', label: 'हिंदी टूल्स हब (/hi) →' },
      { href: '/hi/ssc-photo-signature-resizer', label: 'SSC फोटो रिसाइज़र (हिंदी)' },
      { href: '/hi/rrb-railway-photo-resizer', label: 'रेलवे RRB फोटो रिसाइज़र' },
      { href: '/pdf-tools', label: 'All PDF Tools (English)' },
      { href: '/image-tools', label: 'All Image Tools (English)' },
      { href: '/govt-job-tools', label: 'Govt Exam Tools Hub' },
      { href: '/csc-cyber-cafe-tools', label: 'Setu & CSC Cyber Cafe Hub' },
    ],
    col3Title: 'गोपनीयता व विश्वासार्ह माहिती',
    col3Links: [
      { href: '/about', label: 'आमच्याबद्दल (About)' },
      { href: '/contact', label: 'संपर्क (Contact)' },
      { href: '/privacy', label: 'गोपनीयता धोरण (Privacy)' },
      { href: '/security', label: 'सुरक्षा प्रणाली (Security)' },
      { href: '/data-processing', label: 'डेटा प्रोसेसिंग माहिती' },
      { href: '/terms', label: 'अटी व शर्ती (Terms)' },
      { href: '/sitemap', label: 'HTML साईटमॅप' },
    ],
  },
} as const;

export function RegionalNavbar({ locale }: { locale: RegionalLocale }) {
  const c = COPY[locale];

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-[#e6e3dd]">
      <div className="hidden md:block w-full bg-[#242322] text-white border-b border-[#353431]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 h-9 flex items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.06em]">
          <span className="text-[#d6d3ce] truncate">FileZenith Regional Hub • 100% Browser-Local Processing</span>
          <div className="flex items-center gap-4 text-[#d6d3ce]">
            <Link href="/data-processing" className="hover:text-white underline underline-offset-4 py-1">Privacy Spec</Link>
            <Link href="/sitemap" className="hover:text-white py-1">Directory</Link>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <Link href={c.homeHref} className="flex items-center gap-2 shrink-0">
            <img
              src="/filezenith-logo.png"
              alt="FileZenith Logo"
              width={30}
              height={30}
              className="w-7.5 h-7.5 object-contain"
            />
            <div className="flex flex-col">
              <span className="font-semibold text-lg tracking-[-0.03em] text-[#242322] leading-none">
                FileZenith
              </span>
              <span className="text-[10px] font-medium text-[#5c5955] tracking-wide">
                {c.tagline}
              </span>
            </div>
          </Link>

          <nav aria-label="Regional navigation" className="hidden lg:flex items-center gap-1 text-[13px] font-medium text-[#474542] ml-3">
            <Link href={c.homeHref} className="px-2.5 py-1.5 rounded-[6px] hover:bg-[#f5f4f1] hover:text-[#242322] transition-colors flex items-center gap-1">
              <Home className="w-3.5 h-3.5 text-[#5c5955]" aria-hidden="true" />
              <span>{c.homeLabel}</span>
            </Link>
            {c.links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-2.5 py-1.5 rounded-[6px] hover:bg-[#f5f4f1] hover:text-[#242322] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="fz-pill-group inline-flex items-center gap-1 rounded-full shrink-0 text-xs font-medium bg-[#faf9f7] border-[#e6e3dd]">
          <Languages className="w-3.5 h-3.5 text-[#5c5955] hidden sm:block ml-1.5 mr-0.5 shrink-0" aria-hidden="true" />
          <Link
            href="/"
            className="px-2.5 py-1.5 rounded-full text-[#474542] hover:text-[#242322] transition-colors inline-flex items-center"
          >
            EN
          </Link>
          <Link
            href="/hi"
            aria-current={locale === 'hi' ? 'page' : undefined}
            className={`px-2.5 py-1.5 rounded-full transition-colors inline-flex items-center ${
              locale === 'hi'
                ? 'bg-[#242322] text-white'
                : 'text-[#474542] hover:text-[#242322]'
            }`}
          >
            हिंदी
          </Link>
          <Link
            href="/mr"
            aria-current={locale === 'mr' ? 'page' : undefined}
            className={`px-2.5 py-1.5 rounded-full transition-colors inline-flex items-center ${
              locale === 'mr'
                ? 'bg-[#242322] text-white'
                : 'text-[#474542] hover:text-[#242322]'
            }`}
          >
            मराठी
          </Link>
        </div>
      </div>
    </header>
  );
}

export function RegionalFooter({ locale }: { locale: RegionalLocale }) {
  const c = COPY[locale];

  return (
    <footer className="w-full bg-[#1e1d1c] text-[#d6d3ce] border-t border-[#353431] py-14 px-4 sm:px-8 mt-auto">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <Link href={c.homeHref} className="flex items-center gap-2 w-fit">
              <img src="/filezenith-logo.png" alt="FileZenith Logo" width={30} height={30} className="w-7 h-7 object-contain bg-white rounded-[6px] p-0.5" />
              <span className="font-semibold text-lg tracking-[-0.03em] text-white">FileZenith</span>
            </Link>
            <p className="text-xs text-[#d6d3ce] leading-relaxed font-normal">{c.footerIntro}</p>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] bg-[#292826] border border-[#3f3d3a] text-[#e5e5e5] text-[11px] font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#34d399]" aria-hidden="true" />
              <span>{c.privacyBadge}</span>
            </span>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-mono uppercase tracking-wider text-white flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-[#d6d3ce]" aria-hidden="true" />
              <span>{c.col1Title}</span>
            </h2>
            <ul className="space-y-0.5 text-xs font-normal">
              {c.col1Links.map((lnk) => (
                <li key={lnk.href}>
                  <Link href={lnk.href} className="inline-block py-1.5 text-[#d6d3ce] hover:text-white transition-colors">
                    {lnk.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-mono uppercase tracking-wider text-white flex items-center gap-1.5">
              <Printer className="w-3.5 h-3.5 text-[#d6d3ce]" aria-hidden="true" />
              <span>{c.col2Title}</span>
            </h2>
            <ul className="space-y-0.5 text-xs font-normal">
              {c.col2Links.map((lnk) => (
                <li key={lnk.href}>
                  <Link href={lnk.href} className="inline-block py-1.5 text-[#d6d3ce] hover:text-white transition-colors">
                    {lnk.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-mono uppercase tracking-wider text-white flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-[#d6d3ce]" aria-hidden="true" />
              <span>{c.col3Title}</span>
            </h2>
            <ul className="space-y-0.5 text-xs font-normal">
              {c.col3Links.map((lnk) => (
                <li key={lnk.href}>
                  <Link href={lnk.href} className="inline-block py-1.5 text-[#d6d3ce] hover:text-white transition-colors">
                    {lnk.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[#353431] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-medium text-[#d6d3ce]">
          <p>© {new Date().getFullYear()} FileZenith • Snab Innovations, Nashik, Maharashtra, India</p>
          <div className="flex items-center gap-3">
            <Link href="/" className="inline-block py-1.5 hover:text-white transition-colors">English Edition</Link>
            <span>•</span>
            <Link href="/hi" className="inline-block py-1.5 hover:text-white transition-colors">हिंदी</Link>
            <span>•</span>
            <Link href="/mr" className="inline-block py-1.5 hover:text-white transition-colors">मराठी</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
