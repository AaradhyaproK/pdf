// Handle the small HTML vocabulary emitted by Mammoth. Escape document text
// separately from RTF commands so user content can never become a command.
function escapeText(value: string): string {
  return value.replace(/&(?:amp|lt|gt|quot|apos|nbsp|#39);/g, entity =>
    ({ '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&apos;': "'", '&nbsp;': ' ', '&#39;': "'" } as Record<string, string>)[entity]
  ).replace(/[\\{}]|[^\x20-\x7e]/g, char => {
    if (char === '\\' || char === '{' || char === '}') return '\\' + char;
    if (char === '\t') return '\\tab ';
    const code = char.charCodeAt(0);
    return code < 32 ? ' ' : '\\u' + (code > 32767 ? code - 65536 : code) + '?';
  });
}

export function wordHtmlToRtf(html: string) {
  const lines: string[] = [];
  let paragraph = '';
  let heading = 0;
  let bullet = false;
  let bold = 0;
  let italic = 0;

  function flush() {
    if (paragraph.trim()) {
      const size = heading === 1 ? 36 : heading === 2 ? 28 : heading ? 24 : 22;
      const indent = bullet ? '\\li360\\fi-240\\tx360' : '';
      lines.push('{\\pard\\sa160\\f0\\fs' + size + indent + ' ' +
        (bullet ? '\\bullet\\tab ' : '') + paragraph + '\\par}');
      bullet = false;
    }
    paragraph = '';
  }

  for (const token of html.match(/<[^>]*>|[^<]+/g) ?? []) {
    const tag = token.match(/^<(\/?)([a-z0-9]+)\b/i);
    if (!tag) {
      const style = (heading || bold ? '\\b' : '') + (italic ? '\\i' : '');
      paragraph += style ? '{' + style + ' ' + escapeText(token) + '}' : escapeText(token);
      continue;
    }
    const close = !!tag[1];
    const name = tag[2].toLowerCase();
    const delta = close ? -1 : 1;
    if (name === 'b' || name === 'strong') bold = Math.max(0, bold + delta);
    else if (name === 'i' || name === 'em') italic = Math.max(0, italic + delta);
    else if (name === 'br') paragraph += '\\line ';
    else if (name === 'li') { flush(); bullet = !close; }
    else if (/^h[1-6]$/.test(name)) { flush(); heading = close ? 0 : Number(name[1]); }
    else if (name === 'p' || name === 'tr' || name === 'div' || name === 'blockquote') flush();
  }
  flush();
  if (!lines.length) throw new Error('No readable text found. Try opening the original document in Pages.');
  return '{\\rtf1\\ansi\\ansicpg1252\\deff0{\\fonttbl{\\f0\\fswiss Helvetica;}}\n\\viewkind4\\uc1\n' + lines.join('\n') + '\n}';
}
