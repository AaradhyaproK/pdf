export interface FaqItem {
  question: string;
  answer: string;
  related?: { href: string; label: string };
}

export function faqSchema(items: readonly FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}

// Prevent HTML-like text in a guide or answer from closing the script element.
export function serializeFaqs(items: readonly FaqItem[]): string {
  return JSON.stringify(faqSchema(items)).replace(/</g, '\\u003c');
}
