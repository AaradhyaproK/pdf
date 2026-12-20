export interface PasswordGeneratorOptions {
  length: number;
  includeUppercase: boolean;
  includeLowercase: boolean;
  includeNumbers: boolean;
  includeSymbols: boolean;
  excludeSimilar: boolean;
  mode: 'password' | 'passphrase';
  wordCount?: number;
}

export interface PasswordStrength {
  score: number;
  label: 'Very Weak' | 'Weak' | 'Fair' | 'Strong' | 'Very Strong';
  entropyBits: number;
  timeToCrack: string;
  barColor: string;
}

const PASSPHRASE_WORDS = [
  'apple', 'anchor', 'arrow', 'banner', 'beacon', 'breeze', 'bridge', 'castle', 'cherry', 'clover',
  'cobalt', 'comet', 'crystal', 'dragon', 'eagle', 'ember', 'falcon', 'feather', 'forest', 'frost',
  'galaxy', 'glacier', 'harbor', 'horizon', 'island', 'jasper', 'jungle', 'knight', 'lagoon', 'lantern',
  'legacy', 'legend', 'lotus', 'marble', 'meadow', 'meteor', 'monarch', 'mountain', 'nebula', 'ocean',
  'orbit', 'orchid', 'panther', 'pebble', 'phoenix', 'planet', 'prism', 'pyramid', 'quartz', 'radius',
  'raven', 'river', 'rocket', 'shadow', 'shield', 'silver', 'solar', 'spark', 'spectra', 'sphere',
  'spiral', 'spirit', 'spring', 'star', 'stellar', 'stone', 'summit', 'sunburst', 'tempest', 'thunder',
  'timber', 'titan', 'topaz', 'torrent', 'tower', 'valley', 'velvet', 'vessel', 'vortex', 'whisper',
  'willow', 'wind', 'winter', 'wisdom', 'wolf', 'zenith', 'zephyr', 'zodiac',
];

function randomInt(max: number): number {
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const arr = new Uint32Array(1);
    const limit = Math.floor(0xffffffff / max) * max;
    let x = 0;
    do {
      window.crypto.getRandomValues(arr);
      x = arr[0];
    } while (x >= limit);
    return x % max;
  }
  return Math.floor(Math.random() * max);
}

export function generatePassword(options: PasswordGeneratorOptions): string {
  if (options.mode === 'passphrase') {
    const count = Math.max(3, Math.min(10, options.wordCount || 4));
    const selected: string[] = [];
    for (let i = 0; i < count; i++) {
      selected.push(PASSPHRASE_WORDS[randomInt(PASSPHRASE_WORDS.length)]);
    }
    return selected.join('-');
  }

  let uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let lowercase = 'abcdefghijklmnopqrstuvwxyz';
  let numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

  if (options.excludeSimilar) {
    uppercase = uppercase.replace(/[IO]/g, '');
    lowercase = lowercase.replace(/[l]/g, '');
    numbers = numbers.replace(/[01]/g, '');
  }

  let pool = '';
  const required: string[] = [];

  if (options.includeLowercase && lowercase) {
    pool += lowercase;
    required.push(lowercase[randomInt(lowercase.length)]);
  }
  if (options.includeUppercase && uppercase) {
    pool += uppercase;
    required.push(uppercase[randomInt(uppercase.length)]);
  }
  if (options.includeNumbers && numbers) {
    pool += numbers;
    required.push(numbers[randomInt(numbers.length)]);
  }
  if (options.includeSymbols) {
    pool += symbols;
    required.push(symbols[randomInt(symbols.length)]);
  }

  if (!pool) {
    pool = lowercase;
    required.push(lowercase[randomInt(lowercase.length)]);
  }

  const chars = [...required];
  const remaining = Math.max(0, options.length - chars.length);
  for (let i = 0; i < remaining; i++) {
    chars.push(pool[randomInt(pool.length)]);
  }

  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return chars.join('');
}

export function evaluatePasswordStrength(password: string): PasswordStrength {
  if (!password) {
    return {
      score: 0,
      label: 'Very Weak',
      entropyBits: 0,
      timeToCrack: 'Instant',
      barColor: '#c93b35',
    };
  }

  let poolSize = 0;
  if (/[a-z]/.test(password)) poolSize += 26;
  if (/[A-Z]/.test(password)) poolSize += 26;
  if (/[0-9]/.test(password)) poolSize += 10;
  if (/[^a-zA-Z0-9]/.test(password)) poolSize += 32;
  if (poolSize === 0) poolSize = 26;

  const entropyBits = Math.floor(password.length * Math.log2(poolSize));
  const combinations = Math.pow(poolSize, password.length);
  const seconds = combinations / 1e10;

  let timeToCrack = 'A few seconds';
  if (seconds > 31536000 * 1e6) timeToCrack = 'Millions of years+';
  else if (seconds > 31536000 * 1e3) timeToCrack = 'Thousands of years+';
  else if (seconds > 31536000) timeToCrack = `${Math.round(seconds / 31536000)} years`;
  else if (seconds > 86400) timeToCrack = `${Math.round(seconds / 86400)} days`;
  else if (seconds > 3600) timeToCrack = `${Math.round(seconds / 3600)} hours`;
  else if (seconds > 60) timeToCrack = `${Math.round(seconds / 60)} minutes`;

  if (entropyBits >= 80) {
    return { score: 4, label: 'Very Strong', entropyBits, timeToCrack, barColor: '#047857' };
  }
  if (entropyBits >= 60) {
    return { score: 3, label: 'Strong', entropyBits, timeToCrack, barColor: '#0d9488' };
  }
  if (entropyBits >= 40) {
    return { score: 2, label: 'Fair', entropyBits, timeToCrack, barColor: '#d97706' };
  }
  if (entropyBits >= 25) {
    return { score: 1, label: 'Weak', entropyBits, timeToCrack, barColor: '#ea580c' };
  }
  return { score: 0, label: 'Very Weak', entropyBits, timeToCrack, barColor: '#c93b35' };
}
