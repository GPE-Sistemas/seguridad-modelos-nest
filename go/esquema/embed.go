// Package esquema expone la metadata de persistencia de las entidades de
// Seguridad, derivada de las anotaciones .meta() de los schemas zod de
// seguridad-modelos-nest.
//
// Es la fuente única para seguridad-datos-go: en vez de declarar a mano qué
// campos castea, qué paths son array y qué virtuals popula, todo sale del
// mismo bundle que describe los tipos de los consumidores TypeScript.
//
// El código (bundle_json.go, construir.go, metadata.go) es una COPIA del
// paquete go/esquema de gestion-modelos, sin cambios de lógica: los dos
// bundles siguen la misma convención de anotaciones. Cuando exista el motor
// común (GPE-282) este paquete debería pasar a ser el compartido; mientras
// tanto, un arreglo en uno se replica en el otro.
//
// Lo que este paquete NO hace, a propósito:
//
//   - NO valida bodies. El legacy (Mongoose en strict mode) DESCARTA las
//     claves desconocidas en silencio; validar con las reglas de zod empezaría
//     a RECHAZAR bodies que el legacy aceptaba, que es un cambio de contrato.
//   - NO genera structs. El motor trabaja con documentos dinámicos
//     (map[string]any / bson.M).
package esquema

import _ "embed"

// bundleCrudo es el bundle JSON Schema commiteado. Se regenera con
// `npm run gen:bundle-go` desde dist/json-schema/index.json, que está
// gitignored y por eso no se puede embeber directo.
//
//go:embed bundle.json
var bundleCrudo []byte
