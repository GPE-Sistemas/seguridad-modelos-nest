## _1-_ En package.json agregar la dependencia

```
"modelos": "git://github.com/GPE-Sistemas/seguridad-modelos-nest.git"
```

## _2-_ En package.json agregar el script para actualizar

```
"modelos": "npm install modelos@git+https://github.com/GPE-Sistemas/seguridad-modelos-nest.git#main --force"
```

## _3-_ Instalar la dependencia

```
npm install
```

## _4-_ Importar los modelos requeridos

```
import { ICoordenadas } from 'modelos/src';
```

## Schemas zod, JSON Schema y módulo Go

Desde la 1.3.0 cada tipo se define con un schema zod (`XSchema`), y el tipo
TypeScript (`IX`) conserva el nombre y la forma que tenía. Para los consumidores
TypeScript no cambia nada: siguen importando `modelos/src`.

| Script | Qué hace |
| --- | --- |
| `npm run build` | `tsc` a `dist/` (gitignored). No hay `prepare`: el install de los consumidores no compila. |
| `npm run check:paridad` | Cada tipo es idéntico a `z.infer` de su schema. Con `--contra <ref>`, además, idéntico al de ese commit. |
| `npm run check:ciclos` | Sin imports circulares de valores en `dist/`. |
| `npm run gen:json-schema` | Bundle JSON Schema en `dist/json-schema/index.json`. |
| `npm run gen:bundle-go` | Copia el bundle a `go/esquema/bundle.json` (commiteado). |

Módulo Go: `github.com/GPE-Sistemas/seguridad-modelos-nest/go`. El paquete
`esquema` expone la metadata de persistencia de las 75 colecciones
(`Collection`, `Fields`, `FieldTypes`, `ArrayFields`, `SubSchemas`, `Virtuals`).
Se versiona con tags `go/vX.Y.Z` y el mismo número del `package.json`. Reglas
y pasos para cambiar un campo: `CLAUDE.md`.

## Vecino deprecado — identidad = ConfigVecino

Desde la versión 1.2.0 la colección `vecinos` (`IVecino`) está deprecada: la identidad del vecino
es `IConfigVecino` (una config por persona y cliente), los datos de la persona viven en
`configVecino.datosPersonales` y las FKs nuevas son `idConfigVecino` / `idsConfigVecinos`.
`IConfigVecino.idVecino` y los campos `idVecino`/`idsVecinos`/`idContacto` quedan solo por
compatibilidad (`@deprecated`).

El `user` del token (`ITokenUser`, en `src/interfaces/auth/token-user.ts`) tiene tres formas:

- **Usuario** (operador): `IUsuario`, se reconoce con `esTokenUsuario(u)` (`!!u.usuario`).
- **Vecino, token nuevo**: `ITokenUserVecino` =
  `{ _id: config._id, tipo: 'configvecino', idConfigVecino, idCliente, idVecino? }`,
  se reconoce con `esTokenConfigVecino(u)`.
- **Vecino, token legacy**: `{ _id: vecino._id }` sin `tipo` ni `idConfigVecino`, se reconoce con
  `esTokenVecinoLegacy(u)`. Se acepta y se actualiza a la forma nueva en el primer uso.
