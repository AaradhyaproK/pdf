import { FaqSection } from '@/components/FaqSection';
import type { Metadata } from 'next';
import Link from 'next/link';
import { FileText, ShieldAlert, CheckCircle, Scale } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms of Service & Fair Usage Guidelines',
  description:
    'Review the Terms of Service, acceptable use rules, browser-local processing boundaries, warranties, and contact info for FileZenith free online tools.',
  alternates: {
    canonical: 'https://www.filezenith.com/terms',
  },
  openGraph: {
    title: 'Terms of Service & Usage Rules | FileZenith',
    description:
      'Usage conditions, processing boundaries, warranties, and legal disclosures for FileZenith.',
    url: 'https://www.filezenith.com/terms',
    siteName: 'FileZenith',
    type: 'website',
    images: [
      {
        url: 'https://www.filezenith.com/api/og?title=Terms%20of%20Service&category=Legal&badge=FileZenith',
        width: 1200,
        height: 630,
        alt: 'FileZenith Terms of Service',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms of Service & Usage Rules | FileZenith',
    description: 'Usage conditions and legal disclosures for FileZenith.',
    images: ['https://www.filezenith.com/api/og?title=Terms%20of%20Service&category=Legal&badge=FileZenith'],
  },
};

const questions = [
  {
    question: "What should I check before processing someone else’s file?",
    answer: "Confirm you have permission to use and modify the document or image. Review the acceptable use section above and keep any restrictions on the source file in mind.",
  },
  {
    question: "Does using a preset guarantee a form will accept my file?",
    answer: "No. A preset can help meet a size or format requirement. The receiving service can also check dimensions, document content and other criteria. Review its current instructions before submitting.",
  },
  {
    question: "Where should I send a question about these terms?",
    answer: "Use the contact page or email contact@filezenith.com. Refer to the section you are asking about and describe the intended use without attaching confidential documents.",
    related: { href: "/contact", label: "Ask about the terms" },
  },
];

export default function TermsPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12 space-y-6 sm:space-y-10 text-[#474542]">
      {/* Header Banner */}
      <div className="space-y-3 p-6 sm:p-8 rounded-[16px] bg-white border border-[#e6e3dd] text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-[#f5f4f1] text-[#242322] text-xs font-semibold border border-[#e6e3dd]">
          <Scale className="w-3.5 h-3.5 text-[#242322]" />
          <span>User Agreement &amp; Terms</span>
        </div>
        <span className="fz-eyebrow block">Legal Framework</span>
        <h1 className="fz-display text-2xl sm:text-4xl text-[#242322]">
          Terms of Service
        </h1>
        <p className="text-xs text-[#5c5955] font-medium">
          Last Updated: October 25, 2026 | Effective Date: Immediately
        </p>
      </div>

      <div className="bg-white border border-[#e6e3dd] rounded-[14px] p-6 sm:p-10 space-y-8">
        {/* Section 1: Acceptance of Terms */}
        <section className="space-y-3">
          <h2 className="fz-display text-xl text-[#242322]">1. Acceptance of Terms</h2>
          <p className="text-sm text-[#474542] leading-relaxed">
            By accessing or using <strong className="text-[#242322]">FileZenith</strong> (accessible at <Link href="/" className="text-[#242322] font-semibold underline underline-offset-4">filezenith.com</Link>), you agree to be bound by these Terms of Service. If you do not agree to all terms and conditions, you must not access or use our web tools.
          </p>
        </section>

        {/* Section 2: Services Provided */}
        <section className="space-y-3">
          <h2 className="fz-display text-xl text-[#242322]">2. Service Description &amp; Local Browser Execution</h2>
          <p className="text-sm text-[#474542] leading-relaxed">
            FileZenith provides browser-based utilities for PDF editing, compression, image format conversion, exam-photo resizing, and daily calculations. Core tools process files locally inside your browser where supported without storing files on FileZenith servers. Tools that use external CDNs or URL-fetch helpers are documented on our{' '}
            <Link href="/data-processing" className="text-[#242322] underline underline-offset-4 font-semibold">
              Data Processing page
            </Link>
            .
          </p>
        </section>

        {/* Section 3: Acceptable Use */}
        <section className="space-y-3">
          <h2 className="fz-display text-xl text-[#242322]">3. Acceptable Use Policy</h2>
          <p className="text-sm text-[#474542] leading-relaxed">
            You agree to use FileZenith only for lawful purposes. You must not:
          </p>
          <ul className="list-disc list-inside text-sm text-[#474542] space-y-1.5 pl-2">
            <li>Process documents or images that violate local, state, national, or international copyright or intellectual property laws.</li>
            <li>Use automated bots, scrapers, or scripts to overload or abuse site functionality.</li>
            <li>Attempt to reverse-engineer, decompile, or modify proprietary site assets or scripts outside open-source licensed components.</li>
          </ul>
        </section>

        {/* Section 4: Disclaimer of Warranties */}
        <section className="space-y-3 bg-[#f5f4f1] border border-[#e6e3dd] rounded-[12px] p-6">
          <h2 className="fz-display text-xl text-[#242322] flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-[#242322]" />
            <span>4. Disclaimer of Warranties</span>
          </h2>
          <p className="text-sm text-[#474542] leading-relaxed">
            FileZenith and all tools are provided on an <strong className="text-[#242322]">&quot;AS IS&quot;</strong> and <strong className="text-[#242322]">&quot;AS AVAILABLE&quot;</strong> basis without warranties of any kind, whether express or implied. While we strive for maximum accuracy, fidelity, and stability, FileZenith does not guarantee that converted files will be entirely error-free or uninterrupted. Users are advised to retain copies of their original documents.
          </p>
        </section>

        {/* Section 5: Limitation of Liability */}
        <section className="space-y-3">
          <h2 className="fz-display text-xl text-[#242322]">5. Limitation of Liability</h2>
          <p className="text-sm text-[#474542] leading-relaxed">
            In no event shall FileZenith, its creators, or partners be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the website or file tools.
          </p>
        </section>

        {/* Section 6: Advertising & Links to Third Parties */}
        <section className="space-y-3">
          <h2 className="fz-display text-xl text-[#242322]">6. Advertising &amp; Third-Party Websites</h2>
          <p className="text-sm text-[#474542] leading-relaxed">
            FileZenith displays advertisements via Google AdSense. Google and its certified ad vendors may use cookies or similar technologies to serve ads based on your prior visits to this or other websites. We do not control, and are not responsible for, the content or advertising practices of any third party. For details on how advertising cookies are used and how to opt out, please see our{' '}
            <Link href="/privacy" className="text-[#242322] underline underline-offset-4 font-semibold">
              Privacy Policy
            </Link>
            . Our site may contain links to external sites that are not operated by us. We have no control over and assume no responsibility for the content, privacy policies, or practices of third-party websites or services.
          </p>
        </section>

        {/* Section 7: Contact Information */}
        <section className="space-y-3 border-t border-[#e6e3dd] pt-6">
          <h2 className="fz-display text-xl text-[#242322]">7. Contact Information</h2>
          <p className="text-sm text-[#474542] leading-relaxed">
            FileZenith is operated by <strong className="text-[#242322]">Snab Innovations</strong> (Nashik, Maharashtra, India 422005). Questions regarding these Terms of Service should be directed via our <Link href="/contact" className="text-[#242322] underline underline-offset-4 font-semibold">Contact Page</Link>, or by email at <a href="mailto:contact@filezenith.com" className="text-[#242322] underline underline-offset-4 font-semibold">contact@filezenith.com</a>.
          </p>
        </section>
      </div>
      <FaqSection items={questions} />
    </main>
  );
}
