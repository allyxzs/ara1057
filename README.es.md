# ARA 1057 · Atlas de Reciclaje

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![ARA 1057 Atlas de Reciclaje en acción](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo de ARA 1057" width="96">

> Un mapa de barrios de los puntos limpios de reciclaje — qué materiales
> acepta cada barrio, dónde están los vacíos y qué puntos están
> sobrecargados. Local y privado: mapea solo los puntos que tú describes.

ARA 1057 convierte una lista de puntos limpios en una **cuadrícula de
cobertura barrios × materiales** con 8 materiales — papel, plástico,
vidrio, metal, electrónicos, pilas y baterías, aceite de cocina y
orgánico. Para cada barrio muestra cobertura, materiales que faltan,
puntos por 10 mil habitantes, capacidad y qué tan lleno está; para cada
material, en cuántos barrios se acepta. Señala vacíos de material,
puntos sobrecargados y poco usados, y barrios sin ningún punto
(desiertos de reciclaje), y sugiere dónde abrir, ampliar o promocionar
la recogida.

## Demo

La demo offline es una ciudad ficticia con 6 barrios y 10 puntos limpios
(fecha de referencia 2026-12-17):

```console
$ ./bin/ara1057 demo --lang es
ARA 1057 Atlas de Reciclaje — demo (ciudad ficticia) (2026-12-17)
Puntos limpios: 10 · barrios: 6 · cobertura general: 60.4% · vacíos: 19
Capacidad: 71000 kg/mes · recogido: 52850 kg · uso: 74.4%

Cobertura por barrio (mejor primero):
  Centro           87.5%  2 puntos  faltan: oil
  Jardim Azul        75%  2 puntos  faltan: electronics, organic
  Campo Limpo      62.5%  2 puntos  faltan: glass, metal, oil
  Vila Nova        62.5%  2 puntos  faltan: batteries, oil, organic
  Porto Velho        50%  1 puntos  faltan: paper, plastic, glass, organic
  Alto da Serra      25%  1 puntos  faltan: paper, metal, electronics, batteries, oil, organic
...
Puntos sobrecargados: E1, E6, E8 · Puntos poco usados: ninguno
```

Los informes también hablan inglés y portugués: `./bin/ara1057 demo`
(por defecto) o `--lang pt`. Descubre dónde se acepta un material en la
ciudad de la demo:

```console
$ ./bin/ara1057 find oil
E3  Jardim Azul Hub — Jardim Azul · paper, plastic, glass, metal, oil · use 60% (balanced)
E8  Porto Velho Yard — Porto Velho · metal, electronics, oil, batteries · use 90% (overloaded)
```

![Página del mapa de barrios](assets/print.png)

![Gráfico de cobertura por barrio](assets/grafico.svg)

## Mapea tus propios puntos

```console
$ ./bin/ara1057 atlas ejemplo/ecopontos.json --lang es
$ ./bin/ara1057 atlas mis-puntos.json --json
```

JSON de entrada: `{"neighborhoods":[{"name":"Centro","population":42000}],
"points":[...]}` o solo un arreglo de puntos. Cada punto: `id`, `name`,
`neighborhood`, `materials` (paper, plastic, glass, metal, electronics,
batteries, oil, organic — alias en portugués/español como `vidro`,
`óleo`, `pilhas` también funcionan) y, opcionalmente,
`capacityKgMonth`, `collectedKgMonth`, `openDaysPerWeek`. Declarar un
barrio sin puntos es como el atlas muestra un desierto de reciclaje.

## Ejecuta la página del mapa

```console
$ ./bin/ara1057 serve
ARA 1057 Recycling Atlas 1.0.0 at http://127.0.0.1:10570/ (local only)
```

Abre <http://127.0.0.1:10570/> — un mapa de barrios oscuro con la
cuadrícula de cobertura como héroe, tarjetas por barrio, cobertura por
material, píldoras de vacíos y un formulario para mapear tu propio
punto. La interfaz es **trilingüe** (inglés por defecto, portugués,
español) con selector EN/PT/ES visible; tu elección se guarda en
`localStorage`.

### API local

| Ruta | Qué devuelve |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1057","porta":10570}` |
| `GET /api/demo` | Análisis completo del atlas de la ciudad ficticia de la demo |
| `POST /api/atlas` | Análisis del atlas de los puntos en JSON que envíes |

## Comandos

```console
./bin/ara1057 demo [--json] [--lang en|pt|es]   demo offline (ciudad ficticia)
./bin/ara1057 atlas <puntos.json> [--json]      mapea puntos desde un archivo JSON
./bin/ara1057 find <material> [barrio]          puntos de la demo que aceptan el material
./bin/ara1057 grafico [salida.svg]              gráfico determinístico de cobertura
./bin/ara1057 serve [--porta 10570]             página local del mapa + API
./bin/ara1057 --version
```

## Pruebas

```console
$ make check
```

Ejecuta la suite de pruebas (cobertura/vacíos/capacidad del núcleo,
búsqueda, validación, diccionarios trilingües con el mismo conjunto de
claves, selector/inglés por defecto/localStorage, READMEs enlazados,
API HTTP), verifica que `assets/grafico.svg` coincide byte a byte con
el comando `grafico` y ejecuta la demo en los tres idiomas más el atlas
de ejemplo.

## Privacidad

Local y privado por diseño: el servidor escucha solo en
`127.0.0.1:10570`, sin cuenta, sin telemetría, sin CDN y sin red
externa. TypeScript en Node 22+ (type stripping nativo), **cero
dependencias** — solo la biblioteca estándar.

## Límites honestos

- **Los datos de la demo son ficticios.** Este atlas no conoce puntos
  oficiales: mapea solo los puntos que tú describes, con los materiales
  y capacidades que informas.
- Verifica siempre los **puntos oficiales del municipio**, los
  materiales aceptados y los horarios antes de ir — los puntos abren, se
  mueven y cierran, y las reglas de aceptación varían por ciudad.
- La cobertura cuenta materiales, no distancia: un barrio puede parecer
  cubierto aunque su único punto esté lejos de la mayoría.
- La capacidad y la recogida valen lo que valen los números que
  informas; las bandas de uso (sobrecargado ≥ 90%, poco usado ≤ 20%)
  son heurísticas simples, no un plan de operación.

## Licencia

MIT © 2026 allyxzs — ver [LICENSE](LICENSE).
