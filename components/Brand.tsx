import Link from 'next/link';

export function Brand() {
  return (
    <Link href="/" prefetch={false} className="fz-brand" aria-label="FileZenith home">
      <span className="fz-mark" aria-hidden="true" />
      <span>File<span>Zenith</span></span>
    </Link>
  );
}
