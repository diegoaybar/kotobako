# Kotobako — ことばの箱

Una biblioteca gratuita y de código abierto para aprender japonés. Sin cuentas, sin rastreo y sin backend. Nombre provisional.

## Ejecutar

Requiere Node.js 22.23 o superior.

```sh
npm install
npm run dev      # servidor de desarrollo en http://localhost:4321
npm run build    # sitio estático en dist/
npm run preview  # sirve dist/
npm test         # pruebas unitarias (node:test, sin dependencias extra)
npm run check    # comprobación de tipos de Astro y TypeScript
```

`dist/` puede publicarse en cualquier hosting estático. Para servirlo bajo una subruta, define `BASE_PATH` (por ejemplo `/kotobako`) y `SITE_URL` al construir.

Cada push a `main` se prueba y se publica en GitHub Pages con `.github/workflows/deploy.yml`.

## v0.2

- Migración a Astro + TypeScript estricto, con salida 100 % estática.
- Catálogo separado de la interfaz en `src/data/resources.json`, validado en cada build.
- Interfaz en español (`/`) e inglés (`/en/`).
- Página individual por recurso con ficha de fuente, acceso, licencia y estado de revisión.
- Filtros por texto, nivel y categoría que funcionan sin distinguir mayúsculas ni tildes y se reflejan en la URL.
- Se mantienen favoritos, tema oscuro y práctica de kana; las preferencias existentes de v0.1 siguen funcionando.

## v0.3

- Nuevas herramientas: kanji (102, con lecturas y número de trazos), vocabulario (104 palabras por temas), escucha y escritura.
- La escucha usa la síntesis de voz del navegador y solo voces japonesas instaladas en el dispositivo, para no enviar texto a otros servicios. Sin voz local, la página explica cómo añadir una.
- La escritura es un lienzo con guía, deshacer y comparación con el modelo; en los kanji compara el número de trazos. El orden de los trazos queda pendiente (requiere datos de KanjiVG, CC BY-SA 3.0).
- Las listas de kanji y vocabulario (`src/data/kanji.json`, `src/data/vocabulary.json`) y sus traducciones son una selección propia del proyecto. El JLPT no publica listas oficiales desde 2010, así que sus niveles son sugerencias editoriales.

## Estructura

```
src/data/resources.json   catálogo
src/lib/schema.ts         esquema del catálogo (zod)
src/lib/                  lógica sin dependencias del DOM: filtros, kana, almacenamiento
src/i18n/                 textos de interfaz y rutas por idioma
src/components/, views/   interfaz
src/pages/                rutas; cada archivo solo elige vista e idioma
tests/                    pruebas unitarias
```

Los textos de la interfaz están en `src/i18n/ui.ts`; TypeScript exige que el inglés tenga las mismas claves que el español. Para añadir un idioma, amplía `locales`, añade su diccionario y sus rutas en `src/i18n/routes.ts`, y crea las páginas correspondientes.

## Añadir un recurso

Añade una entrada a `src/data/resources.json`. El build falla si no cumple el esquema:

| Campo | Descripción |
| --- | --- |
| `id` | Identificador en minúsculas con guiones; forma la URL. |
| `title`, `provider` | Nombre del recurso y su titular. |
| `category` | `books`, `exams`, `reading`, `courses`, `audio`, `dictionaries`, `grammar` o `writing`. |
| `description.es`, `description.en` | Descripción redactada por el proyecto. No copies textos del sitio original. |
| `levels`, `levelBasis` | Niveles JLPT y si son `official` (solo materiales oficiales del JLPT) o `editorial`. |
| `languages` | Códigos ISO 639 de los idiomas del recurso (`mul` para varios). |
| `url` | Fuente, siempre HTTPS. |
| `access.cost`, `access.account` | `free`/`freemium` y `none`/`optional`/`required`. |
| `license.name`, `license.url` | Licencia o condiciones de uso declaradas por el titular. |
| `reviewed` | Fecha ISO de la última verificación de acceso y licencia, o `null` si está pendiente. |

## Contenido y licencias

Kotobako enlaza a recursos externos; no los aloja ni los redistribuye. Los recursos pertenecen a sus respectivos titulares. No se copian libros de texto de pago ni contenido de terceros sin permiso explícito, y cualquier material incorporado en el futuro debe registrar su fuente, condiciones de acceso y licencia en el catálogo.

Los niveles asignados son sugerencias editoriales, no equivalencias oficiales, excepto en los materiales oficiales del JLPT; la web lo indica en cada ficha.

**Revisión (2026-12-12):** acceso y licencia verificados en el sitio original de 9 de los 12 recursos. Quedan pendientes (`reviewed: null`):

- `jlpt-books` y `jlpt-samples`: jlpt.jp estaba en mantenimiento. Confirmar también si `jlpt-books` debe enlazar a los cuadernos oficiales, que se venden en librerías (Bonjinsha), o solo a las muestras gratuitas de jlpt.jp.
- `ojad`: el servidor de `gavo.t.u-tokyo.ac.jp` no respondía; el dominio sigue activo.

La web muestra «Pendiente de revisión» en esas fichas.

## Privacidad

Sin cuentas, cookies, analítica ni peticiones a terceros. Los favoritos (`kotobako:saved`) y el tema (`kotobako:theme`) se guardan solo en `localStorage` del navegador. Los enlaces externos se abren con `noopener noreferrer`.

## Próximos pasos

1. Completar la revisión de los recursos JLPT y OJAD.
2. Añadir guías de estudio y datos KanjiVG/JMdict tras verificar licencias y atribuciones.
3. Implementar importación/exportación de progreso, flashcards y práctica JLPT original.
4. Implementar lectura asistida con tokenización japonesa; Rust/WASM solo si el rendimiento lo justifica.

## Créditos

Los trazados de los iconos de `src/components/Icon.astro` proceden de [Lucide](https://lucide.dev) (licencia ISC).

## Licencia del código

MIT; no cubre materiales de terceros. Antes de publicar, confirma el nombre y titular de copyright.
