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
      { href: '/mr/pdf-compress-200kb', label: 'PDF 200KB' },
      { href: '/mr/aadhaar-card-print-size', label: 'आधार प्रिंट' },
    ],
    footerIntro:
      'FileZenith मराठी विभाग — MPSC, महाराष्ट्र पोलीस भरती, महाडीबीटी, डिजिटल ७/१२ PDF कॉम्प्रेशन आणि आधार-पॅन टूल्स थेट तुमच्या ब्राउझरमध्ये मोफत चालतात.',
    privacyBadge: '१००% लोकल ब्राउझर प्रोसेसिंग • अपलोड नाही',
    col1Title: 'मराठी सरकारी व PDF टूल्स',
    col1Links: [
      { href: '/mr', label: 'सर्व मराठी टूल्स हब →' },
      { href: '/mr/mpsc-police-bharti-photo-resizer', label: 'MPSC व पोलीस भरती फोटो रिसाइझर' },
      { href: '/mr/satbara-utara-pdf', label: 'डिजिटल ७/१२ व ८-अ PDF कॉम्प्रेसर' },
      { href: '/mr/pdf-compress-200kb', label: 'PDF 200KB / 100KB लहान करा' },
      { href: '/mr/aadhaar-card-print-size', label: 'आधार कार्ड प्रिंट (PVC व A4)' },
      { href: '/mr/pan-card-photo-resizer', label: 'पॅन कार्ड फोटो 213×213 px' },
      { href: '/mr/signature-resizer-10-20kb', label: 'स्वाक्षरी 10–20KB व क्लीनर' },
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
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-2xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <Link href={c.homeHref} className="flex items-center gap-2 shrink-0">
            <img
              src="/filezenith-logo.png"
              alt="FileZenith Logo"
              width={32}
              height={32}
              className="w-8 h-8 object-contain"
            />
            <div className="flex flex-col">
              <span className="font-black text-base sm:text-lg tracking-tight text-slate-900 leading-none">
                FileZenith
              </span>
              <span className="text-[10px] font-bold text-indigo-700 tracking-wide">
                {c.tagline}
              </span>
            </div>
          </Link>

          <nav aria-label="Regional navigation" className="hidden lg:flex items-center gap-1 text-xs font-bold text-slate-700 ml-3">
            <Link href={c.homeHref} className="px-2.5 py-1.5 rounded-lg hover:bg-slate-100 hover:text-indigo-700 flex items-center gap-1">
              <Home className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
              <span>{c.homeLabel}</span>
            </Link>
            {c.links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-2.5 py-1.5 rounded-lg hover:bg-slate-100 hover:text-indigo-700 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] font-extrabold shrink-0">
          <Languages className="w-3.5 h-3.5 text-slate-500 hidden sm:block" aria-hidden="true" />
          <Link
            href="/"
            className="px-2.5 py-1 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
          >
            EN
          </Link>
          <Link
            href="/hi"
            className={`px-2.5 py-1 rounded-full border transition-colors ${
              locale === 'hi'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            हिंदी
          </Link>
          <Link
            href="/mr"
            className={`px-2.5 py-1 rounded-full border transition-colors ${
              locale === 'mr'
                ? 'bg-orange-700 text-white border-orange-700'
                : 'border-slate-200 text-slate-700 hover:bg-slate-100'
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
    <footer className="w-full bg-white text-slate-600 border-t border-slate-200/90 pt-10 pb-10 px-4 sm:px-8 mt-auto">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <Link href={c.homeHref} className="flex items-center gap-2 w-fit">
              <img src="/filezenith-logo.png" alt="FileZenith Logo" width={30} height={30} className="w-7 h-7 object-contain" />
              <span className="font-black text-lg text-slate-900">FileZenith</span>
            </Link>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">{c.footerIntro}</p>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
              <span>{c.privacyBadge}</span>
            </span>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
              <span>{c.col1Title}</span>
            </h2>
            <ul className="space-y-0.5 text-xs font-medium">
              {c.col1Links.map((lnk) => (
                <li key={lnk.href}>
                  <Link href={lnk.href} className="inline-block py-1 text-slate-600 hover:text-indigo-700 hover:underline">
                    {lnk.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
              <Printer className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
              <span>{c.col2Title}</span>
            </h2>
            <ul className="space-y-0.5 text-xs font-medium">
              {c.col2Links.map((lnk) => (
                <li key={lnk.href}>
                  <Link href={lnk.href} className="inline-block py-1 text-slate-600 hover:text-indigo-700 hover:underline">
                    {lnk.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
              <span>{c.col3Title}</span>
            </h2>
            <ul className="space-y-0.5 text-xs font-medium">
              {c.col3Links.map((lnk) => (
                <li key={lnk.href}>
                  <Link href={lnk.href} className="inline-block py-1 text-slate-600 hover:text-indigo-700 hover:underline">
                    {lnk.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-medium text-slate-600">
          <p>© {new Date().getFullYear()} FileZenith • Snab Innovations, Nashik, Maharashtra, India</p>
          <div className="flex items-center gap-3">
            <Link href="/" className="inline-block py-1 hover:text-indigo-700">English Edition</Link>
            <span>•</span>
            <Link href="/hi" className="inline-block py-1 hover:text-indigo-700">हिंदी</Link>
            <span>•</span>
            <Link href="/mr" className="inline-block py-1 hover:text-indigo-700">मराठी</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
