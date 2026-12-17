// Explicit suffixes keep drag/drop, paste and the native file dialog in sync.
// Office packages often arrive with an empty MIME type or application/zip.
export const fileTypes = {
  pdf: { label: 'PDF', accept: '.pdf' },
  image: { label: 'image', accept: '.jpg,.jpeg,.png,.webp,.avif,.gif,.bmp' },
  document: { label: 'file', accept: '.pdf,.jpg,.jpeg,.png,.webp,.bmp,.gif' },
  scan: { label: 'file', accept: '.pdf,.jpg,.jpeg,.png' },
  metadata: { label: 'file', accept: '.pdf,.jpg,.jpeg,.png,.webp' },
  pictures: { label: 'file', accept: '.jpg,.jpeg,.png,.webp,.heic,.heif,.pdf' },
  heic: { label: 'photo', accept: '.heic,.heif' },
  word: { label: 'Word document', accept: '.docx' },
  numbers: { label: 'Numbers file', accept: '.numbers' },
  pages: { label: 'Pages file', accept: '.pages' },
  html: { label: 'HTML file', accept: '.html,.htm,.txt' },
} as const;

export type FileKind = keyof typeof fileTypes;

export function formatsFor(kind: FileKind) {
  return fileTypes[kind].accept.split(',').filter(part => part !== '.jpeg')
    .map(part => part.slice(1).toUpperCase()).join(', ');
}

export function validateSelection(kind: FileKind, files: File[], multiple: boolean) {
  if (!multiple && files.length > 1) return 'Add one file at a time.';
  const extensions = fileTypes[kind].accept.split(',');
  for (const file of files) {
    if (!file.size) return file.name + ' is empty. Choose another file.';
    if (!extensions.some(ext => file.name.toLowerCase().endsWith(ext))) {
      return file.name + ' is unsupported here. Choose ' + formatsFor(kind) + '.';
    }
  }
  return '';
}

export function formatBytes(bytes: number) {
  if (bytes < 1024) return bytes + ' B';
  const mb = bytes >= 1024 * 1024;
  return Number((bytes / (mb ? 1048576 : 1024)).toFixed(mb ? 2 : 1)) + (mb ? ' MB' : ' KB');
}

export function uniqueName(fileName: string, names: Set<string>) {
  const ext = fileName.lastIndexOf('.');
  const base = ext > 0 ? fileName.slice(0, ext) : fileName;
  const suffix = ext > 0 ? fileName.slice(ext) : '';
  let name = fileName;
  for (let i = 2; names.has(name.toLowerCase()); i++) name = base + ' (' + i + ')' + suffix;
  names.add(name.toLowerCase());
  return name;
}

export function imageFilename(name: string, mime: string) {
  const formats: Record<string, string> = {
    'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp',
    'image/gif': 'gif', 'image/bmp': 'bmp', 'image/avif': 'avif',
  };
  return formats[mime] ? name.replace(/\.[^.]+$/, '') + '.' + formats[mime] : name;
}

export function outputName(stem: string, extension: string) {
  const clean = stem.replace(/[\\/:*?"<>|]/g, '-').trim().replace(/^\.+|\.+$/g, '');
  return (clean || 'download') + extension;
}
