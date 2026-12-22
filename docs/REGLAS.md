# Reglas de seguridad-modelos-nest, con detalle

Movido desde `CLAUDE.md` el 2026-12-22 (GPE-353), sin cambios de contenido.

Repositorio de modelos Typescript compartidos entre los distintos servicios del sistema. Contiene las definiciones de las entidades, DTOs y otros tipos comunes que son utilizados en múltiples servicios.

Los demás servicios del sistema importan este repositorio como un paquete NPM.
## Schemas zod y módulo Go (desde 1.3.0)

Desde la 1.3.0 cada tipo sale de un schema zod con anotaciones de persistencia.
Esas anotaciones generan la metadata de `seguridad-datos-go`. La convención es la
misma de `gestion-modelos`: leer su `CLAUDE.md` antes de tocar un schema. Lo de
abajo es lo propio de este repo.

### 1. Cómo lo consumen los demás: fuente, sin `prepare`

- Los consumidores importan **el fuente** (`from 'modelos/src'`, y una ruta interna
  `modelos/src/interfaces/vecinos/config-notificaciones`) por git-dependency a
  `#main`, sin versión fija. Cada uno compila `src/` con su propio `tsc`.
- Por eso **no hay `prepare`** (a diferencia de `gestion-modelos`): un error de
  `tsc` acá no rompe el `npm install` de nadie. Sí rompe el **build** del
  consumidor que refresque el lock: antes de mergear, `npm run build` verde acá
  y el build de `seguridad-datos`, `seguridad-admin` y `seguridad-admin-web`
  apuntando a la rama.
- `build` (tsc a `dist/`, gitignored) existe para los scripts de generación y los
  chequeos, no para los consumidores.
- **Valores en runtime**: un consumidor NestJS que importe un *valor* (un
  `XSchema`, un enum, `ROLES`) emite `require('modelos/src')`, que en Node no
  resuelve (es `.ts`). Hoy ninguno lo hace. Las webs Angular sí pueden porque
  su bundler compila el fuente. Si una API necesita un schema en runtime, hay
  que resolverlo antes (paquete compilado o `paths`), no importarlo y ver qué pasa.
- `zod` va **fijado exacto** (`4.6.7`; `gestion-modelos` se actualiza aparte, en GPE-328).
  Cambiarla es un cambio de dependencia de todas las APIs y webs: chequeo de
  supply-chain y versión con más de 7 días.

### 2. Los tipos de las entidades están escritos a mano, y es a propósito

Los DTOs y sub-documentos se exportan como `export type IX = z.infer<typeof XSchema>`.
Las ~77 entidades (marcadas con `// Entidad: tipo escrito a mano`) declaran su
`interface IX` a mano con la misma forma. **No pasarlas a `z.infer`.** Se probó
el 17-dic-2026 y `tsc` falla con:

- `TS2456`/`TS7022` (tipo circular) en `IPopulate`, `IConfigVecino`, `ICategoriaVecino`:
  los populates `z.custom<IX>()` cierran ciclos entre entidades.
- `TS7056` (declaración demasiado larga) en `alerta-estado.model.ts` y `alerta.dto.ts`.

La red es `npm run check:paridad`: verifica que cada `IX` sea **idéntico** a
`z.infer<typeof XSchema>`. Con `--contra <ref>` verifica además que ningún tipo
cambió respecto de ese commit. Es lo que demostró que el pasaje a zod no cambió
nada:

```
npm run check:paridad -- --contra effa756 --ignorar IMensajeAudioClienteSirena,IMensajeAuthSirena,IMensajeBalizaSirena,IMensajeBalizaSirenaOperador,IMensajeSonidoSirena,IMensajeSonidoSirenaOperador,IMensajeUbicacionSirena
```

Los 7 ignorados usan el enum `ETipoEventoSirena`. TypeScript compara los enums
por declaración, y la copia de `<ref>` tiene la suya: no es una diferencia real.

`npm run check:ciclos` (sobre `dist/`) detecta imports circulares de **valores**.
Antes de zod no importaban (eran sólo tipos). Ahora un ciclo deja un schema
`undefined` en runtime: los populates entre entidades van con `z.custom<T>()` e
`import type`.

### 3. Agregar o cambiar un campo

1. Cambiar el schema zod **y** el tipo a mano si es una entidad, con su
   anotación (`x-bson`, `x-ref`, `x-populate`, `x-setter`, `x-computed`: tabla en el
   `CLAUDE.md` de `gestion-modelos`), tomada del schema Mongoose de `seguridad-datos`.
2. `npm run build && npm run check:paridad && npm run check:ciclos`
3. `npm run gen:json-schema && npm run gen:bundle-go` y commitear
   `go/esquema/bundle.json`. El workflow `bundle-go.yml` falla si quedó
   desincronizado.
4. Subir la versión del `package.json`. Cuando `seguridad-datos-go` lo consuma,
   tagear `go/vX.Y.Z` con **el mismo número**. El prefijo `go/` es obligatorio porque
   el módulo vive en un subdirectorio. Module path:
   `github.com/GPE-Sistemas/seguridad-modelos-nest/go` (major 1, sin sufijo; si
   llega a 2 pasa a `/go/v2`). **Los tags y releases los pide Carlos: un agente
   no los pushea solo.** Un tag de release va con su release de GitHub (`gh release create`).

### 4. `go/esquema`

Es una copia del paquete de `gestion-modelos` con agregados que ese bundle no
necesitaba: los *boolean schemas* de las tuplas (`[lng, lat]` de los geojson),
`type` como array en las uniones de primitivos y el casteo de un nullable
(`anyOf: [boolean, null]` → boolean, `tipoNoNulo`). No valida
bodies ni genera structs, igual que el original. Cuando exista el motor común
(GPE-282), este paquete debería pasar a ser el compartido. Mientras tanto, un
arreglo en uno se replica en el otro.

## Vecino deprecado — identidad = ConfigVecino

Desde la versión 1.2.0 la colección `vecinos` (`IVecino`) está deprecada. La identidad de un
vecino es su **ConfigVecino** (`IConfigVecino`, una por persona y cliente): los datos de la
persona viven en `configVecino.datosPersonales` y las FKs nuevas son `idConfigVecino` /
`idsConfigVecinos`.

- `IConfigVecino.idVecino` es una FK obsoleta a `vecinos`: existe solo por compatibilidad
  (tokens legacy y datos históricos). Las configs dadas de alta sin Vecino no la tienen.
- `idVecino`, `idsVecinos`, `idContacto`, `ICrearVecino`, `IUpdateVecino` y los virtuals
  `vecino?: IVecino` quedan `@deprecated`; no se borran (Mongoose `strictPopulate`) hasta la
  fase C.

### Token (`IToken.user: ITokenUser`, ver `src/interfaces/auth/token-user.ts`)

| Forma | `user` | Discriminador |
| --- | --- | --- |
| Usuario (operador) | `IUsuario` (`usuario`, `roles`, `idCliente`, ...) | `esTokenUsuario(u)` → `!!u.usuario` |
| Vecino, token nuevo | `ITokenUserVecino`: `{ _id: config._id, tipo: 'configvecino', idConfigVecino, idCliente, idVecino? }` | `esTokenConfigVecino(u)` → `u.tipo === 'configvecino' \|\| !!u.idConfigVecino` |
| Vecino, token legacy | `{ _id: vecino._id }` (sin `tipo`, sin `usuario`, sin `idConfigVecino`) | `esTokenVecinoLegacy(u)` |

En el token nuevo `_id` es el `_id` del ConfigVecino; en el legacy es el `_id` de `vecinos`. Los
tokens legacy se aceptan y se actualizan a la forma nueva en el primer uso
(`PUT /oauth/token/:accessToken/user` de seguridad-datos). `idVecino` en el token nuevo es
opcional y viaja solo si la config lo tiene (compat).
