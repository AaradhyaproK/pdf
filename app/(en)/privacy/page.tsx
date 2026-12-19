import { FaqSection } from '@/components/FaqSection';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck,
  Lock,
  Eye,
  Cookie,
  Mail,
  ServerOff,
  BarChart3,
  Settings,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy & Client-Side Data Handling',
  description:
    'Read FileZenith’s privacy policy: how local in-browser file tools work, exceptions for URL/CDN helpers, cookies, AdSense, analytics, and consent controls.',
  alternates: {
    canonical: 'https://www.filezenith.com/privacy',
  },
  openGraph: {
    title: 'Privacy Policy & Data Handling | FileZenith',
    description:
      'Browser-local processing policy, cookies, consent settings, and third-party disclosures for FileZenith.',
    url: 'https://www.filezenith.com/privacy',
    siteName: 'FileZenith',
    type: 'website',
    images: [
      {
        url: 'https://www.filezenith.com/api/og?title=Privacy%20Policy%20%26%20Data%20Handling&category=Trust%20%26%20Privacy&badge=FileZenith',
        width: 1200,
        height: 630,
        alt: 'FileZenith Privacy Policy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy & Data Handling | FileZenith',
    description:
      'How FileZenith handles browser-local file tools, URL/CDN helper exceptions, analytics, and ad consent.',
    images: [
      'https://www.filezenith.com/api/og?title=Privacy%20Policy%20%26%20Data%20Handling&category=Trust%20%26%20Privacy&badge=FileZenith',
    ],
  },
};

const questions = [
  {
    question: "Where can I change my advertising and analytics preferences?",
    answer: "Open Cookie Settings in the footer. Review the available categories, make your choices and save them. Repeat this in each browser or browser profile you use.",
  },
  {
    question: "What does FileZenith save when I bookmark a tool?",
    answer: "The Saved list stores tool identifiers in this browser. It does not include your documents or results. Clearing site data can remove the list. When storage is blocked, the list may last only for the current visit.",
  },
  {
    question: "Does clearing FileZenith site data remove my downloaded documents?",
    answer: "No. Site data and downloaded files are managed separately by your browser and operating system. Use your file manager to find or delete saved copies.",
  },
  {
    question: "How do I ask a question about information sent through the contact form?",
    answer: "Email privacy@filezenith.com with enough detail to identify the message, such as its approximate date and the address you used. Avoid including sensitive attachments.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6 sm:space-y-10 text-[#474542]">
      {/* Header Banner */}
      <div className="space-y-3 p-6 sm:p-8 rounded-[16px] bg-white border border-[#e6e3dd] text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-[#f5f4f1] text-[#242322] text-xs font-semibold border border-[#e6e3dd]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#15803d]" aria-hidden="true" />
          <span>Privacy-First In-Browser Processing</span>
        </div>
        <span className="fz-eyebrow block">Privacy &amp; Data Standards</span>
        <h1 className="fz-display text-2xl sm:text-4xl text-[#242322]">
          Privacy Policy
        </h1>
        <p className="text-xs text-[#5c5955] font-medium">
          Last Updated: December 8, 2026 | Effective Date: Immediately
        </p>
      </div>

      {/* Summary Highlights Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-[14px] bg-white border border-[#e6e3dd] space-y-2">
          <div className="flex items-center gap-2 text-[#242322] font-semibold text-xs sm:text-sm">
            <ServerOff className="w-4 h-4 text-[#15803d] shrink-0" aria-hidden="true" />
            <span>No Document Storage Servers</span>
          </div>
          <p className="text-xs text-[#474542] leading-relaxed">
            Core PDF, image, exam-photo, and utility tools process files locally in your browser where supported without uploading documents to FileZenith storage servers. Specific URL-fetch and CDN model exceptions are documented on our{' '}
            <Link href="/data-processing" className="text-[#242322] font-semibold underline underline-offset-4">
              Data Processing page
            </Link>
            .
          </p>
        </div>

        <div className="p-5 rounded-[14px] bg-white border border-[#e6e3dd] space-y-2">
          <div className="flex items-center gap-2 text-[#242322] font-semibold text-xs sm:text-sm">
            <Cookie className="w-4 h-4 text-[#242322] shrink-0" />
            <span>Advertising &amp; Cookie Transparency</span>
          </div>
          <p className="text-xs text-[#474542] leading-relaxed">
            We use Google AdSense to display advertisements and Google Analytics to measure traffic.
            These services use cookies and similar technologies. You can review and change your
            choices at any time using the &ldquo;Cookie Settings&rdquo; link in our footer.
          </p>
        </div>
      </div>

      {/* Section 1: Introduction */}
      <section className="space-y-3 bg-white p-6 sm:p-8 rounded-[14px] border border-[#e6e3dd]">
        <h2 className="fz-display text-xl text-[#242322]">1. Introduction</h2>
        <p className="text-sm text-[#474542] leading-relaxed">
          Welcome to <strong className="text-[#242322]">FileZenith</strong> (accessible at{' '}
          <Link href="/" className="text-[#242322] font-semibold underline underline-offset-4">
            filezenith.com
          </Link>
          ). We are deeply committed to respecting your privacy and protecting your personal data.
          This Privacy Policy explains how we collect, use, disclose, and safeguard your information
          when you visit our website and use our suite of online PDF, image, and utility tools.
        </p>
        <p className="text-sm text-[#474542] leading-relaxed">
          This Privacy Policy explains what information is processed locally on your device, when network helpers or third-party scripts run, and how consent and cookie preferences work when using FileZenith. Note that FileZenith is an independent web utility platform designed for privacy-sensitive workflows, without formal third-party compliance audits or certifications.
        </p>

      {/* Section 2: Browser-Native Computation & Document Security */}
      <section className="space-y-3 pt-4 border-t border-[#e6e3dd]">
        <h2 className="fz-display text-xl text-[#242322]">
          2. Local In-Browser Processing &amp; Network Exceptions
        </h2>
        <p className="text-sm text-[#474542] leading-relaxed">
          Most FileZenith file converters, compressors, editors, and calculators run locally in your web browser without sending document files to FileZenith storage servers:
        </p>
        <ul className="list-disc list-inside text-sm text-[#474542] space-y-1.5 pl-2">
          <li>
            <strong className="text-[#242322]">Local Browser Execution:</strong> Core PDF, image, exam-photo, and calculator tools process inputs inside browser RAM where supported. Your documents are not stored on FileZenith servers.
          </li>
          <li>
            <strong className="text-[#242322]">On-Demand CDN Assets:</strong> Selecting client-side OCR (<code>/pdf/ocr</code>), AI background removal (<code>/image/remove-background</code>), or cursive fonts in Signature Maker fetches model/runtime or font files from third-party CDNs (<code>cdn.jsdelivr.net</code>, <code>staticimgly.com</code>, or Google Fonts) while document pixels remain local.
          </li>
          <li>
            <strong className="text-[#242322]">Tab Close &amp; Memory Limits:</strong> Temporary browser memory, Canvas buffers, and generated Object URLs remain only in your active page session and are released when you reset the tool or close the browser tab.
          </li>
          <li>
            <strong className="text-[#242322]">Network-Assisted Helpers:</strong> Optional features requiring cross-origin fetches — Live URL lookup in HTML-to-PDF (<code>/api/fetch-url</code>) and support submissions (<code>/api/contact</code>) — transmit only the URL or form fields you enter. Review our{' '}
            <Link href="/data-processing" className="text-[#242322] font-semibold underline underline-offset-4">
              Data Processing Architecture
            </Link>{' '}
            for a tool-by-tool breakdown.
          </li>
        </ul>
      </section>

      {/* Section 3: Information We Collect */}
      <section className="space-y-3 pt-4 border-t border-[#e6e3dd]">
        <h2 className="fz-display text-xl text-[#242322]">3. Information We Collect</h2>
        <p className="text-sm text-[#474542] leading-relaxed">
          We do not require user accounts, passwords, or personal identity details to use our tools.
          We do not knowingly collect personally identifiable information such as your name, address,
          or phone number through the tools themselves. We do collect the following categories of
          information automatically:
        </p>
        <ul className="list-disc list-inside text-sm text-[#474542] space-y-2 pl-2">
          <li>
            <strong className="text-[#242322]">Device &amp; Usage Information (Google Analytics):</strong> We use Google
            Analytics 4 to understand aggregate site usage. This may include your browser type,
            operating system, device category, referring URL, pages visited, approximate
            general geographic location (country and city level), and site interaction events. With analytics consent, some converters, checkers, and PDF tools report the tool name and outcome. These events do not include file names, sizes or contents. IP
            addresses are anonymised. You can opt out at any time via the &ldquo;Cookie
            Settings&rdquo; link in our footer or the{' '}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#242322] underline underline-offset-4 font-semibold"
            >
              Google Analytics Opt-out Browser Add-on
            </a>
            .
          </li>
          <li>
            <strong className="text-[#242322]">Aggregate Traffic Measurement (Cloudflare Web Analytics):</strong> We use
            Cloudflare Web Analytics for privacy-friendly, aggregated pageview counting. It is
            cookie-free and does not track individuals across sites.
          </li>
          <li>
            <strong className="text-[#242322]">Advertising Data (Google AdSense):</strong> Google and its certified ad
            vendors may set cookies to serve ads based on your prior visits to this or other
            websites. See Section 4 for full details and your opt-out options.
          </li>
          <li>
            <strong className="text-[#242322]">Local Storage (Your Device Only):</strong> We use your browser&apos;s{' '}
            <code className="text-[11px] bg-[#f5f4f1] border border-[#e6e3dd] px-1.5 py-0.5 rounded-[4px] text-[#242322]">localStorage</code> to store
            purely functional preferences on your own device. This includes your saved tool identifiers, your consent choice, a
            locally generated anonymous visitor identifier, a local counter of pageviews and ad
            impressions, and a local log of which tools you have used. This data never leaves your
            browser, is not linked to any account, and is erased when you clear your browser
            storage. It is used for first-party performance measurement and for remembering your
            settings &mdash; it is not used to build an advertising profile.
          </li>
          <li>
            <strong className="text-[#242322]">Contact Form Submissions:</strong> If you voluntarily contact us through our
            contact form, we collect the name, email address, subject, and message you provide, in
            order to respond to you. See Section 9.
          </li>
        </ul>
      </section>

      {/* Section 4: Google AdSense & Third-Party Cookies */}
      <section className="space-y-4 bg-[#f5f4f1] border border-[#e6e3dd] rounded-[12px] p-6">
        <h2 className="fz-display text-xl text-[#242322] flex items-center gap-2">
          <Cookie className="w-5 h-5 text-[#242322]" />
          <span>4. Cookies, Google AdSense &amp; Third-Party Advertising</span>
        </h2>
        <p className="text-sm text-[#474542] leading-relaxed">
          FileZenith displays advertisements served by third-party advertising vendors, including{' '}
          <strong className="text-[#242322]">Google AdSense</strong>, to keep our document tools 100% free. Please review how
          third-party advertising cookies are used:
        </p>
        <ul className="list-disc list-inside text-sm text-[#474542] space-y-2 pl-2">
          <li>
            <strong className="text-[#242322]">Third-Party Vendor Cookies:</strong> Google and other third-party vendors use
            cookies to serve ads based on your prior visits to FileZenith or other websites on the
            Internet.
          </li>
          <li>
            <strong className="text-[#242322]">Google&apos;s Advertising Cookie (DART):</strong> Google&apos;s use of
            advertising cookies enables it and its partners to serve ads to you based on your visit
            to our site and/or other sites on the Internet.
          </li>
          <li>
            <strong className="text-[#242322]">Opting Out of Personalized Advertising:</strong> Users may opt out of
            personalized advertising by visiting{' '}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#242322] underline underline-offset-4 font-semibold"
            >
              Google Ads Settings
            </a>
            . Alternatively, you can opt out of third-party vendor use of cookies for personalized
            advertising by visiting{' '}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#242322] underline underline-offset-4 font-semibold"
            >
              www.aboutads.info
            </a>
            . You can also opt out of interest-based advertising on{' '}
            <a
              href="https://www.youronlinechoices.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#242322] underline underline-offset-4 font-semibold"
            >
              Your Online Choices
            </a>
            .
          </li>
          <li>
            <strong className="text-[#242322]">Google Partner Sites Policy:</strong> To learn how Google collects, uses, and
            protects data when you visit sites that display Google AdSense ads, please visit
            Google&apos;s official policy page:{' '}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#242322] underline underline-offset-4 font-semibold inline-flex items-center gap-1"
            >
              How Google uses information from sites or apps that use our services
            </a>
            .
          </li>
          <li>
            <strong className="text-[#242322]">Advertising Labels:</strong> Every advertisement we serve is clearly labelled
            &ldquo;Advertisement&rdquo; so that it is always distinguishable from our own content
            and navigation.
          </li>
        </ul>
      </section>

      {/* Section 5: Consent & European Regulations */}
      <section className="space-y-3 pt-4 border-t border-[#e6e3dd]">
        <h2 className="fz-display text-xl text-[#242322] flex items-center gap-2">
          <Settings className="w-5 h-5 text-[#242322]" />
          <span>5. Consent Management &amp; European Regulations</span>
        </h2>
        <p className="text-sm text-[#474542] leading-relaxed">
          FileZenith provides an in-app Cookie &amp; Consent banner supporting Google Consent Mode v2 so visitors can accept or decline optional analytics and advertising storage before granting consent.
        </p>
        <ul className="list-disc list-inside text-sm text-[#474542] space-y-2 pl-2">
          <li>
            <strong className="text-[#242322]">Consent Mode v2:</strong> Before any Google tag loads, we set the default
            consent state to &ldquo;denied&rdquo; for advertising and analytics storage. Nothing is
            stored for advertising purposes until you actively opt in.
          </li>
          <li>
            <strong className="text-[#242322]">Your Choice Persists:</strong> Your decision is saved in your browser&apos;s
            local storage and is honoured on every subsequent visit.
          </li>
          <li>
            <strong className="text-[#242322]">Change Your Mind Anytime:</strong> Use the &ldquo;Cookie Settings&rdquo; link
            in our footer to reopen the preferences panel at any time and withdraw or change your
            consent.
          </li>
          <li>
            <strong className="text-[#242322]">Global Privacy Control:</strong> If your browser sends the Global Privacy
            Control (GPC) signal, we treat it as a valid opt-out request and keep optional
            advertising and analytics cookies disabled.
          </li>
          <li>
            <strong className="text-[#242322]">Withdrawal:</strong> You may withdraw consent at any time, with effect going
            forward, without any detriment to your use of the tools.
          </li>
        </ul>
      </section>

      {/* Section 6: Web Analytics */}
      <section className="space-y-3 pt-4 border-t border-[#e6e3dd]">
        <h2 className="fz-display text-xl text-[#242322] flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-[#15803d]" />
          <span>6. Web Analytics Services</span>
        </h2>
        <p className="text-sm text-[#474542] leading-relaxed">
          We use two analytics services to measure how our site performs:
        </p>
        <ul className="list-disc list-inside text-sm text-[#474542] space-y-2 pl-2">
          <li>
            <strong className="text-[#242322]">Google Analytics 4:</strong> Provides aggregated pageview, engagement, and
            traffic-source reporting. IP addresses are anonymised, Google Signals are disabled, and
            ad data redaction is enabled. It respects your consent choice.
          </li>
          <li>
            <strong className="text-[#242322]">Cloudflare Web Analytics:</strong> A cookie-free, privacy-friendly counter that
            measures aggregate traffic without identifying individual users or building cross-site
            behavioural profiles.
          </li>
        </ul>
        <p className="text-sm text-[#474542] leading-relaxed">
          Neither service is used to build advertising profiles on our own site. Where analytics
          storage is denied, these services operate in a limited, cookieless mode.
        </p>
      </section>

      {/* Section 7: Children's Privacy */}
      <section className="space-y-3 pt-4 border-t border-[#e6e3dd]">
        <h2 className="fz-display text-xl text-[#242322]">7. Children&apos;s Privacy (COPPA)</h2>
        <p className="text-sm text-[#474542] leading-relaxed">
          Our website and utility tools are intended for general audiences. We do not knowingly
          collect or solicit any personal information from children under the age of 13. If you
          believe a child has provided us with personal information, please contact us at{' '}
          <a href="mailto:privacy@filezenith.com" className="text-[#242322] underline underline-offset-4 font-semibold">
            privacy@filezenith.com
          </a>{' '}
          and we will delete it promptly. Because our services are entirely client-side, we do not
          knowingly build behavioural profiles of children.
        </p>
      </section>

      {/* Section 8: Your Rights (GDPR / CCPA) */}
      <section className="space-y-3 pt-4 border-t border-[#e6e3dd]">
        <h2 className="fz-display text-xl text-[#242322] flex items-center gap-2">
          <Eye className="w-5 h-5 text-[#242322]" />
          <span>8. Your Data Rights (GDPR &amp; CCPA/CPRA)</span>
        </h2>
        <p className="text-sm text-[#474542] leading-relaxed">
          Depending on where you live, you may have the right to:
        </p>
        <ul className="list-disc list-inside text-sm text-[#474542] space-y-1.5 pl-2">
          <li>Request access to the personal data we hold about you.</li>
          <li>Request correction of inaccurate personal data.</li>
          <li>Request erasure of your personal data.</li>
          <li>Object to, or request restriction of, certain processing.</li>
          <li>Request a portable copy of your data.</li>
          <li>
            Opt out of the sale or sharing of personal information for cross-context behavioural
            advertising (California residents).
          </li>
          <li>Complain to your local data protection supervisory authority.</li>
        </ul>
        <p className="text-sm text-[#474542] leading-relaxed">
          Because the analytics and advertising data described in this policy is either stored only
          in your own browser or held by Google under your own Google account, you can exercise most
          of these rights directly with us, with Google, or by clearing your browser storage. To
          make a request to us, email{' '}
          <a
            href="mailto:privacy@filezenith.com"
            className="text-[#242322] underline underline-offset-4 font-semibold"
          >
            privacy@filezenith.com
          </a>
          . We respond to verified requests within 30 days.
        </p>
      </section>

      {/* Section 9: Contact Form Data */}
      <section className="space-y-3 pt-4 border-t border-[#e6e3dd]">
        <h2 className="fz-display text-xl text-[#242322]">
          9. Data You Submit Through the Contact Form
        </h2>
        <p className="text-sm text-[#474542] leading-relaxed">
          When you send us a message through our contact form, we use the name, email address,
          subject, and message you provide solely to respond to your enquiry. We do not sell this
          information, we do not add you to a marketing list without your separate consent, and we
          do not retain the message longer than necessary to deal with your request and meet any
          legal obligations. You may ask us to delete your message at any time.
        </p>
      </section>

      {/* Section 10: Data Retention & Security */}
      <section className="space-y-3 pt-4 border-t border-[#e6e3dd]">
        <h2 className="fz-display text-xl text-[#242322] flex items-center gap-2">
          <Lock className="w-5 h-5 text-[#15803d]" />
          <span>10. Data Retention &amp; Security</span>
        </h2>
        <p className="text-sm text-[#474542] leading-relaxed">
          Your files are never stored, so there is nothing for us to retain. Locally stored
          preferences and counters remain on your device until you clear your browser storage.
          Contact-form messages are retained only for as long as needed to resolve your enquiry.
          The site is served over HTTPS, and all processing of your documents happens in an isolated
          browser sandbox on your own device.
        </p>
      </section>

      {/* Section 11: Third-Party Links */}
      <section className="space-y-3 pt-4 border-t border-[#e6e3dd]">
        <h2 className="fz-display text-xl text-[#242322]">
          11. Third-Party Links &amp; Embedded Content
        </h2>
        <p className="text-sm text-[#474542] leading-relaxed">
          Some of our guides link to external websites, including official government recruitment
          portals and documentation pages. We do not control and are not responsible for the
          content, privacy policies, or practices of those third-party sites. We recommend that you
          review their privacy policies before providing any personal information.
        </p>
      </section>

      {/* Section 12: Updates */}
      <section className="space-y-3 pt-4 border-t border-[#e6e3dd]">
        <h2 className="fz-display text-xl text-[#242322]">12. Changes to This Privacy Policy</h2>
        <p className="text-sm text-[#474542] leading-relaxed">
          We may update this Privacy Policy from time to time to reflect changes in web practices,
          technical architecture, or legal requirements. Any modifications will be posted directly
          on this page with an updated effective date. We will post a notice on the homepage for any
          material change.
        </p>
      </section>

      {/* Section 13: Contact Information */}
      <section className="space-y-3 border-t border-[#e6e3dd] pt-6">
        <h2 className="fz-display text-xl text-[#242322] flex items-center gap-2">
          <Mail className="w-5 h-5 text-[#242322]" />
          <span>13. Contact Information</span>
        </h2>
        <p className="text-sm text-[#474542] leading-relaxed">
          FileZenith is developed and operated by <strong className="text-[#242322]">Snab Innovations</strong> (Nashik,
          Maharashtra, India 422005). If you have any questions, privacy inquiries, or data
          protection requests regarding this Privacy Policy, please contact us via our{' '}
          <Link href="/contact" className="text-[#242322] underline underline-offset-4 font-semibold">
            Contact Page
          </Link>
          , or email our dedicated data protection desk directly at{' '}
          <a
            href="mailto:privacy@filezenith.com"
            className="text-[#242322] underline underline-offset-4 font-semibold"
          >
            privacy@filezenith.com
          </a>
          .
        </p>
      </section>
      </section>
      <FaqSection items={questions} />
    </main>
  );
}
