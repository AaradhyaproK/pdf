import fs from 'node:fs';
import path from 'node:path';

/**
 * Post-build HTML optimizer:
 * Moves Next.js client runtime & hydration chunk <script src="/_next/static/chunks/*.js"> tags
 * into a tiny non-blocking progressive hydration loader triggered right after First Contentful Paint
 * (and hero image completion / first user interaction).
 *
 * This preserves 100% of SSR HTML/CSS/Hero WebP/Font preloads, canonical tags, JSON-LD,
 * interactive React hydration, and Next.js client navigation while ensuring JS hydration never
 * races ahead of or blocks First/Largest Contentful Paint on slow mobile networks.
 */

const APP_HTML_ROOT = path.join(process.cwd(), '.next', 'server', 'app');

function walkHtmlFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtmlFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

function buildBootScript(chunks) {
  const serialized = JSON.stringify(chunks);
  return `<script>(function(){if(window.__fzBoot)return;window.__fzBoot=1;var chunks=${serialized};var loaded=0;function load(){if(loaded)return;loaded=1;for(var i=0;i<chunks.length;i++){var c=chunks[i];var s=document.createElement("script");s.src=c.s;s.async=false;if(c.i)s.id=c.i;if(c.c!==undefined)s.crossOrigin=c.c;document.head.appendChild(s);}}function sched(){requestAnimationFrame(function(){setTimeout(load,0);});}function ready(){var hero=document.querySelector('img[fetchpriority="high"]');if(hero&&!hero.complete){hero.addEventListener("load",sched,{once:true});hero.addEventListener("error",sched,{once:true});setTimeout(load,1800);return;}sched();}if("PerformanceObserver"in window){try{var po=new PerformanceObserver(function(list){var items=list.getEntries();for(var k=0;k<items.length;k++){if(items[k].name==="first-contentful-paint"){po.disconnect();ready();return;}}});po.observe({type:"paint",buffered:true});}catch(e){ready();}}else if(document.readyState==="complete"){ready();}else{window.addEventListener("load",ready,{once:true});}["pointerdown","keydown","touchstart"].forEach(function(ev){window.addEventListener(ev,load,{once:true,passive:true});});setTimeout(load,3000);})();</script>`;
}

function transformHtml(html) {
  // Collect external Next chunk scripts (skip noModule legacy polyfill & already-processed HTML)
  if (html.includes('window.__fzBoot')) return html;

  const chunks = [];
  const seenSrc = new Set();

  const scriptRegex = /<script\b([^>]*\bsrc="(\/_next\/static\/chunks\/[^"]+\.js)"[^>]*)><\/script>/gi;
  let stripped = html.replace(scriptRegex, (full, attrs, src) => {
    if (/\bnoModule\b/i.test(attrs)) {
      return full;
    }
    if (!seenSrc.has(src)) {
      seenSrc.add(src);
      const idMatch = attrs.match(/\bid="([^"]+)"/i);
      const hasCrossOrigin = /\bcrossorigin(?:="([^"]*)")?/i.test(attrs);
      const crossMatch = attrs.match(/\bcrossorigin="([^"]*)"/i);
      const entry = { s: src };
      if (idMatch) entry.i = idMatch[1];
      if (hasCrossOrigin) entry.c = crossMatch ? crossMatch[1] : '';
      chunks.push(entry);
    }
    return '';
  });

  if (chunks.length === 0) return html;

  // Remove script preloads for chunks we are loading post-FCP so they don't compete with hero/CSS
  stripped = stripped.replace(/<link\b[^>]*\bas="script"[^>]*\/?>/gi, '');

  const bootScript = buildBootScript(chunks);
  const bodyCloseIdx = stripped.lastIndexOf('</body>');
  if (bodyCloseIdx === -1) return html;
  return stripped.slice(0, bodyCloseIdx) + bootScript + stripped.slice(bodyCloseIdx);
}

const files = walkHtmlFiles(APP_HTML_ROOT);
let updated = 0;
for (const file of files) {
  const original = fs.readFileSync(file, 'utf8');
  const next = transformHtml(original);
  if (next !== original) {
    fs.writeFileSync(file, next);
    updated++;
  }
}

console.log(`postbuild-optimize: processed ${files.length} HTML files, optimized ${updated}.`);
