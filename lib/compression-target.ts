type SizeUnit = 'KB' | 'MB';

export function legacyCompressionTarget(search: string, hash: string, allowed: readonly string[]): { value: number; unit: SizeUnit } | null {
  const query = new URLSearchParams(search).get('target')?.toLowerCase();
  const fragment = hash.slice(1).toLowerCase();
  const target = [query, fragment].find(value => value && allowed.includes(value));
  const match = target?.match(/^(\d+)(kb|mb)$/);
  return match ? { value: Number(match[1]), unit: match[2] === 'mb' ? 'MB' : 'KB' } : null;
}
