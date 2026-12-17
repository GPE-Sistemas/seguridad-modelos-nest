// Chequeo de paridad de tipos. Dos verificaciones, las dos a nivel de tipos
// (tsc --noEmit, strict), sin correr nada:
//
// 1. SIEMPRE: cada tipo exportado que tiene schema (`IX` ↔ `XSchema`) es
//    IDÉNTICO a `z.infer<typeof XSchema>`. Es la red de las entidades, cuyo
//    tipo está escrito a mano (CLAUDE.md §2): si alguien toca el schema y no
//    el tipo, o al revés, esto falla.
//
// 2. Con `--contra <ref>`: cada tipo exportado en `<ref>` (un commit, tag o
//    rama de git) sigue existiendo y es IDÉNTICO al de hoy. Es lo que probó
//    que el pasaje a zod (1.3.0) no cambió ningún tipo:
//      npm run check:paridad -- --contra effa756 --ignorar <tipos>
//
//    `--ignorar A,B` saltea tipos en la comparación contra <ref>. Hace falta
//    para los que usan un enum: la copia de <ref> declara SU enum, y TypeScript
//    compara los enums por nombre de declaración, no por forma (los 7
//    IMensaje*Sirena con `ETipoEventoSirena`).
//
// "Idéntico" es la relación de identidad de TypeScript (el truco de las dos
// funciones genéricas), más estricta que la asignabilidad mutua.
//
// Escribe en .paridad/ (gitignored) y lo borra al terminar salvo --conservar.

import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = join(raiz, '.paridad');

const args = process.argv.slice(2);
const iContra = args.indexOf('--contra');
const contra = iContra >= 0 ? args[iContra + 1] : null;
const conservar = args.includes('--conservar');
const iIgnorar = args.indexOf('--ignorar');
const ignorar = new Set(iIgnorar >= 0 ? (args[iIgnorar + 1] || '').split(',') : []);
if (iContra >= 0 && !contra) {
  console.error('uso: npm run check:paridad [-- --contra <ref>] [--conservar]');
  process.exit(1);
}

// Exports de tipos y valores de un index.ts, vía el checker.
function exportsDe(index) {
  const program = ts.createProgram([index], {
    strict: true,
    resolveJsonModule: true,
    esModuleInterop: true,
    skipLibCheck: true,
    noEmit: true,
  });
  const checker = program.getTypeChecker();
  const sf = program.getSourceFile(index);
  const sym = checker.getSymbolAtLocation(sf);
  const tipos = new Set();
  const valores = new Set();
  for (const e of checker.getExportsOfModule(sym)) {
    const real = e.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(e) : e;
    const genérico = (real.declarations || []).some(
      (d) => d.typeParameters && d.typeParameters.length,
    );
    if (real.flags & (ts.SymbolFlags.Interface | ts.SymbolFlags.TypeAlias) && !genérico)
      tipos.add(e.name);
    if (real.flags & ts.SymbolFlags.Variable) valores.add(e.name);
  }
  return { tipos, valores };
}

// Mismo criterio de nombres que el pasaje: `IX` → `XSchema`; si conviven `IX`
// y `X`, el schema de `X` lleva sufijo (`XEnumSchema` / `XTypeSchema`).
function schemaDe(n, tipos, valores) {
  if (/^I[A-Z]/.test(n)) return n.slice(1) + 'Schema';
  if (tipos.has('I' + n)) {
    return [n + 'EnumSchema', n + 'TypeSchema'].find((s) => valores.has(s));
  }
  return n + 'Schema';
}

rmSync(tmp, { recursive: true, force: true });
mkdirSync(tmp, { recursive: true });

const actual = exportsDe(join(raiz, 'src', 'index.ts'));
const lineas = [
  `import type { z } from 'zod';`,
  `import type * as N from '../src';`,
  `import type * as S from '../src';`,
  `type Igual<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;`,
  `function igual<A, B>(_: Igual<A, B>) {}`,
  '',
  '// 1. tipo ↔ schema',
];
let pares = 0;
for (const t of [...actual.tipos].sort()) {
  const s = schemaDe(t, actual.tipos, actual.valores);
  if (!s || !actual.valores.has(s)) continue;
  lineas.push(`igual<N.${t}, z.infer<typeof S.${s}>>(true);`);
  pares++;
}

let contraCount = 0;
if (contra) {
  const legado = join(tmp, 'legado');
  mkdirSync(legado, { recursive: true });
  const tar = execFileSync('git', ['archive', '--format=tar', contra, 'src'], { cwd: raiz });
  writeFileSync(join(tmp, 'legado.tar'), tar);
  execFileSync('tar', ['-xf', 'legado.tar', '-C', 'legado'], { cwd: tmp });
  const viejo = exportsDe(join(legado, 'src', 'index.ts'));
  lineas.push('', `// 2. contra ${contra}`, `import type * as V from './legado/src';`);
  const faltan = [...viejo.tipos].filter((t) => !actual.tipos.has(t));
  if (faltan.length) {
    console.error(`ERROR: ${faltan.length} tipos exportados en ${contra} ya no existen:`);
    for (const f of faltan) console.error(`  ${f}`);
    process.exit(1);
  }
  for (const t of [...viejo.tipos].sort()) {
    if (ignorar.has(t)) continue;
    lineas.push(`igual<V.${t}, N.${t}>(true);`);
    contraCount++;
  }
}

writeFileSync(join(tmp, 'check.ts'), lineas.join('\n') + '\n');
writeFileSync(
  join(tmp, 'tsconfig.json'),
  JSON.stringify({
    compilerOptions: {
      strict: true,
      noEmit: true,
      skipLibCheck: true,
      resolveJsonModule: true,
      esModuleInterop: true,
      module: 'Node16',
      moduleResolution: 'node16',
      target: 'ES2020',
      lib: ['ES2020', 'DOM'],
    },
    files: ['check.ts'],
  }),
);

let ok = true;
try {
  execFileSync(process.execPath, [require.resolve('typescript/bin/tsc'), '-p', tmp], {
    cwd: raiz,
    stdio: 'inherit',
  });
} catch {
  ok = false;
}
if (!conservar) rmSync(tmp, { recursive: true, force: true });
if (!ok) {
  console.error(
    `ERROR: hay tipos que no coinciden (cada error de check.ts es un par distinto; ` +
      `correr con --conservar para ver ${relative(raiz, join(tmp, 'check.ts'))}).`,
  );
  process.exit(1);
}
console.log(
  `OK: ${pares} pares tipo ↔ schema idénticos` +
    (contra ? `; ${contraCount} tipos idénticos a ${contra}` : ''),
);
