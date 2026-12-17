import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ROOT = process.cwd();

export function loadTsModule(relPath) {
  const absPath = path.join(ROOT, relPath);
  const src = fs.readFileSync(absPath, 'utf8');
  const transpiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
    fileName: absPath,
  }).outputText;

  const mod = { exports: {} };
  const fn = new Function('require', 'module', 'exports', '__filename', '__dirname', (transpiled));
  const localRequire = (spec) => {
    if (spec.startsWith('@/')) {
      const target = path.join(ROOT, spec.slice(2));
      if (fs.existsSync(target + '.ts')) return loadTsModule(spec.slice(2) + '.ts');
    }
    if (spec.startsWith('./') || spec.startsWith('../')) {
      const resolved = path.resolve(path.dirname(absPath), spec);
      if (fs.existsSync(resolved + '.ts')) {
        return loadTsModule(path.relative(ROOT, resolved + '.ts'));
      }
    }
    return require(spec);
  };
  fn(localRequire, mod, mod.exports, absPath, path.dirname(absPath));
  return mod.exports;
}
