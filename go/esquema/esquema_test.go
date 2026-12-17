package esquema

import (
	"slices"
	"testing"
)

func cargarParaTest(t *testing.T) *Registro {
	t.Helper()
	r, err := Cargar()
	if err != nil {
		t.Fatalf("Cargar: %v", err)
	}
	return r
}

func TestCargarIndexaLasEntidadesPorColeccionYPorSchema(t *testing.T) {
	r := cargarParaTest(t)

	if n := len(r.Todas()); n < 75 {
		t.Errorf("Todas() devolvió %d entidades; esperaba al menos 75", n)
	}
	m, ok := r.PorColeccion("alertas")
	if !ok {
		t.Fatal(`PorColeccion("alertas") no encontró la entidad`)
	}
	if m.Schema != "AlertaSchema" {
		t.Errorf("Schema = %q; esperaba AlertaSchema", m.Schema)
	}
	porSchema, ok := r.PorSchema("AlertaSchema")
	if !ok {
		t.Fatal(`PorSchema("AlertaSchema") no encontró la entidad`)
	}
	if porSchema != m {
		t.Error("PorColeccion y PorSchema devolvieron instancias distintas")
	}
}

func TestFieldsTraeLosPathsTopLevelSinIDNiVirtuals(t *testing.T) {
	m, _ := cargarParaTest(t).PorColeccion("alertas")

	for _, esperado := range []string{"idCliente", "idBoton", "fechaCreacion", "geojson"} {
		if !slices.Contains(m.Fields, esperado) {
			t.Errorf("Fields no tiene %q", esperado)
		}
	}
	if slices.Contains(m.Fields, "_id") {
		t.Error("Fields incluye _id y no debería")
	}
	for _, virtual := range []string{"cliente", "boton", "centrosMonitoreo"} {
		if slices.Contains(m.Fields, virtual) {
			t.Errorf("Fields incluye el virtual %q: es un x-populate, no un path del documento", virtual)
		}
	}
	if !slices.IsSorted(m.Fields) {
		t.Error("Fields tiene que venir ordenado para que el diff contra el meta sea estable")
	}
}

func TestFieldTypesCasteaLosTiposDeLaAnotacion(t *testing.T) {
	r := cargarParaTest(t)
	casos := []struct {
		coleccion, path string
		esperado        FieldType
	}{
		{"alertas", "idCliente", ObjectID},
		{"alertas", "fechaCreacion", Date},
		{"alertas", "activa", Bool},
		{"vecinos", "idsCliente", ObjectIDArray},
		// El setter gana sobre el tipo: Mongoose lo aplica también al castear.
		{"sirenas", "chipId", Lowercase},
		{"usuarios", "usuario", Lowercase},
		{"usuarios", "sexo", Bool},
		// `boolean | null`: zod emite anyOf [boolean, null] y Mongoose lo
		// castea como boolean (construir.go, tipoNoNulo).
		{"vecinos", "sexo", Bool},
	}
	for _, c := range casos {
		m, ok := r.PorColeccion(c.coleccion)
		if !ok {
			t.Fatalf("no existe la colección %q", c.coleccion)
		}
		if real, ok := m.FieldTypes[c.path]; !ok {
			t.Errorf("%s: FieldTypes no tiene %q (esperaba %v)", c.coleccion, c.path, c.esperado)
		} else if real != c.esperado {
			t.Errorf("%s: FieldTypes[%q] = %v; esperaba %v", c.coleccion, c.path, real, c.esperado)
		}
	}
}

func TestLasTuplasNoRompenLaCarga(t *testing.T) {
	// alertas.geojson tiene coordenadas `[lng, lat]` (z.tuple), que zod emite
	// con `"items": false`. Es un Mixed: no se baja adentro.
	m, _ := cargarParaTest(t).PorColeccion("alertas")
	for path := range m.FieldTypes {
		if len(path) > len("geojson.") && path[:len("geojson.")] == "geojson." {
			t.Errorf("FieldTypes tiene %q, que está adentro de un Mixed", path)
		}
	}
}

func TestArrayFieldsSonLosArraysTopLevelPersistidos(t *testing.T) {
	m, _ := cargarParaTest(t).PorColeccion("alertas")
	if !slices.Contains(m.ArrayFields, "idsCentrosMonitoreo") {
		t.Error("ArrayFields no tiene idsCentrosMonitoreo")
	}
	if slices.Contains(m.ArrayFields, "centrosMonitoreo") {
		t.Error("ArrayFields incluye el virtual `centrosMonitoreo` y no debería")
	}
}

func TestVirtualsTraduceElRefDeSchemaAColeccion(t *testing.T) {
	r := cargarParaTest(t)

	a, _ := r.PorColeccion("alertas")
	v, ok := a.Virtuals["cliente"]
	if !ok {
		t.Fatal("alertas: Virtuals no tiene `cliente`")
	}
	if v.Ref != "clientes" || v.LocalField != "idCliente" || v.ForeignField != "_id" || !v.JustOne {
		t.Errorf("alertas: Virtuals[cliente] = %+v", v)
	}
	if v := a.Virtuals["centrosMonitoreo"]; v.Ref != "centromonitoreos" || v.JustOne {
		t.Errorf("alertas: Virtuals[centrosMonitoreo] = %+v; esperaba centromonitoreos, justOne=false", v)
	}

	// foreignField distinto de _id: sirena.sim se popula por iccid.
	s, _ := r.PorColeccion("sirenas")
	if v := s.Virtuals["sim"]; v.Ref != "sims" || v.LocalField != "iccidSim" || v.ForeignField != "iccid" {
		t.Errorf("sirenas: Virtuals[sim] = %+v", v)
	}
}
