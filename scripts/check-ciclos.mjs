// Detecta imports circulares EN RUNTIME entre los módulos compilados (dist/).
//
// Antes de zod este paquete era solo tipos y los ciclos de imports no
// importaban: tsc los borra. Ahora cada schema es un valor, y un ciclo de
// imports de valores hace que un módulo lea un schema todavía `undefined`
// (CommonJS) o tire ReferenceError (ESM, ej. el bundle de una web Angular).
// Los populates entre entidades van con z.custom<T>() e `import` de tipos,
// que tsc borra: ese es el mecanismo que mantiene esto en cero.
//
// Pre-requisito: npm run build. Falla (exit 1) si hay algún ciclo.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(raiz, 'dist');
if (!existsSync(dist)) {
  console.error('falta dist/: correr npm run build');
  process.exit(1);
}

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (p.endsWith('.js')) out.push(p);
  }
  return out;
}

function resolver(desde, spec) {
  if (!spec.startsWith('.')) return null; // paquetes externos (zod)
  const base = resolve(dirname(desde), spec);
  for (const c of [base, base + '.js', join(base, 'index.js')]) {
    if (existsSync(c) && statSync(c).isFile()) return c;
  }
  return null; // .json, etc.
}

const grafo = new Map();
for (const f of walk(dist)) {
  const src = readFileSync(f, 'utf8');
  const deps = new Set();
  for (const m of src.matchAll(/require\(["']([^"']+)["']\)/g)) {
    const r = resolver(f, m[1]);
    if (r) deps.add(r);
  }
  grafo.set(f, deps);
}

const ciclos = [];
const estado = new Map(); // 1 visitando, 2 hecho
const pila = [];
function visitar(n) {
  estado.set(n, 1);
  pila.push(n);
  for (const d of grafo.get(n) || []) {
    if (estado.get(d) === 1) ciclos.push(pila.slice(pila.indexOf(d)).concat(d));
    else if (!estado.get(d)) visitar(d);
  }
  pila.pop();
  estado.set(n, 2);
}
for (const n of grafo.keys()) if (!estado.get(n)) visitar(n);

if (ciclos.length) {
  console.error(`ERROR: ${ciclos.length} ciclos de imports en runtime:`);
  for (const c of ciclos.slice(0, 20))
    console.error('  ' + c.map((x) => relative(dist, x).replace(/\\/g, '/')).join(' → '));
  process.exit(1);
}
console.log(`OK: ${grafo.size} módulos, sin ciclos de imports en runtime`);
