# seguridad-modelos-nest

Este archivo es corto a propósito: la regla de cada sección, sin el detalle. El porqué completo está en `docs/REGLAS.md`, con la misma numeración. La convención de los schemas es la de `gestion-modelos`: leé su `CLAUDE.md` antes de tocar uno.

Modelos TypeScript compartidos por los servicios de seguridad. Cada tipo sale de un schema zod, y sus anotaciones generan la metadata de `seguridad-datos-go`.

## 1. Los demás consumen el fuente, sin `prepare`

- Importan `modelos/src` desde `#main`, sin versión fija, y lo compilan con su propio `tsc`. Antes de mergear: `npm run build` verde acá y el build de `seguridad-datos`, `seguridad-admin` y `seguridad-admin-web` apuntando a la rama.
- Una API NestJS sólo puede importar **tipos**. Un valor (un `XSchema`, un enum, `ROLES`) emite un `require` de un `.ts` y falla en runtime. Las webs Angular sí pueden.
- `zod` va fijado exacto. Cambiarlo afecta a todas las APIs y webs: chequeo de supply-chain y versión con más de 7 días.

## 2. Los tipos de las entidades están escritos a mano, y es a propósito

No pasarlos a `z.infer`: se probó y `tsc` falla por ciclos (TS2456, TS7022) y por tamaño (TS7056). `npm run check:paridad` verifica que cada `IX` sea idéntico a su schema. Los populates entre entidades van con `z.custom<T>()` e `import type`: un import circular de valores deja un schema `undefined`, y lo detecta `npm run check:ciclos`.

## 3. Agregar o cambiar un campo

1. Cambiar el schema zod con su anotación, tomada del schema Mongoose de `seguridad-datos`. Si es una entidad, también el tipo a mano.
2. `npm run build && npm run check:paridad && npm run check:ciclos`
3. `npm run gen:json-schema && npm run gen:bundle-go`, y commitear `go/esquema/bundle.json`.
4. Subir la versión de `package.json`. El tag de Go es `go/vX.Y.Z`, con el mismo número. Los tags y releases los pide Carlos: un agente no los pushea solo.

## 4. `go/esquema`

Es una copia del paquete de `gestion-modelos` con agregados. Hasta que exista el motor común (GPE-282), un arreglo en uno se replica en el otro.

## Vecino está deprecado: la identidad es ConfigVecino

Las FK nuevas son `idConfigVecino` e `idsConfigVecinos`. Lo marcado `@deprecated` (`idVecino`, `idsVecinos`, los virtuals `vecino`) no se borra hasta la fase C, por `strictPopulate`. En un token de vecino, `_id` puede ser el de ConfigVecino o, en los legacy, el de `vecinos`: distinguirlos con `esTokenConfigVecino` y `esTokenVecinoLegacy`. Detalle en `docs/REGLAS.md`.
