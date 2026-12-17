# ARA 1057 · Recycling Atlas

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1057 Recycling Atlas in action](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1057 logo" width="96">

> A neighborhood map of recycling drop-off points — which materials each
> district accepts, where the gaps are, and which points are overloaded.
> Local and private: it maps only the points you describe.

ARA 1057 turns a list of recycling drop-off points (ecopontos) into a
**neighborhood × material coverage grid** over 8 materials — paper,
plastic, glass, metal, electronics, batteries, cooking oil and organic.
For every neighborhood it shows coverage, missing materials, points per
10k residents, capacity and how full it is; for every material, how many
neighborhoods accept it. It flags material gaps, overloaded and
underused points, and neighborhoods with no point at all (recycling
deserts), then suggests where to open, expand or promote collection next.

## Demo

The offline demo is a fictional city with 6 neighborhoods and 10
drop-off points (reference date 2026-12-17):

```console
$ ./bin/ara1057 demo
ARA 1057 Recycling Atlas — demo (fictional city) (2026-12-17)
Drop-off points: 10 · neighborhoods: 6 · overall coverage: 60.4% · gaps: 19
Capacity: 71000 kg/month · collected: 52850 kg · utilization: 74.4%

Coverage by neighborhood (best first):
  Centro           87.5%  2 pts  missing: oil
  Jardim Azul        75%  2 pts  missing: electronics, organic
  Campo Limpo      62.5%  2 pts  missing: glass, metal, oil
  Vila Nova        62.5%  2 pts  missing: batteries, oil, organic
  Porto Velho        50%  1 pts  missing: paper, plastic, glass, organic
  Alto da Serra      25%  1 pts  missing: paper, metal, electronics, batteries, oil, organic
...
Overloaded points: E1, E6, E8 · Underused points: none
```

Reports also speak Portuguese and Spanish: `./bin/ara1057 demo --lang pt`
(or `--lang es`). Find where a material is accepted in the demo city:

```console
$ ./bin/ara1057 find oil
E3  Jardim Azul Hub — Jardim Azul · paper, plastic, glass, metal, oil · use 60% (balanced)
E8  Porto Velho Yard — Porto Velho · metal, electronics, oil, batteries · use 90% (overloaded)
```

![Neighborhood map page](assets/print.png)

![Coverage per neighborhood chart](assets/grafico.svg)

## Map your own points

```console
$ ./bin/ara1057 atlas exemplo/ecopontos.json
$ ./bin/ara1057 atlas my-points.json --json
```

Input JSON: `{"neighborhoods":[{"name":"Centro","population":42000}],
"points":[...]}` or just an array of points. Each point: `id`, `name`,
`neighborhood`, `materials` (paper, plastic, glass, metal, electronics,
batteries, oil, organic — Portuguese/Spanish aliases like `vidro`,
`óleo`, `pilhas` also work), and optionally `capacityKgMonth`,
`collectedKgMonth`, `openDaysPerWeek`. Declaring a neighborhood with no
points is how the atlas shows a recycling desert.

## Run the map page

```console
$ ./bin/ara1057 serve
ARA 1057 Recycling Atlas 1.0.0 at http://127.0.0.1:10570/ (local only)
```

Open <http://127.0.0.1:10570/> — a dark neighborhood map with the
coverage grid as hero, neighborhood cards, material coverage, gap pills
and a form to map your own point. The interface is **trilingual**
(English by default, Português, Español) with a visible EN/PT/ES
selector; your choice is saved in `localStorage`.

### Local API

| Route | What it returns |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1057","porta":10570}` |
| `GET /api/demo` | Full atlas analysis of the fictional demo city |
| `POST /api/atlas` | Atlas analysis of the points JSON you send |

## Commands

```console
./bin/ara1057 demo [--json] [--lang en|pt|es]   offline demo (fictional city)
./bin/ara1057 atlas <points.json> [--json]      map points from a JSON file
./bin/ara1057 find <material> [neighborhood]    demo points accepting a material
./bin/ara1057 grafico [out.svg]                 deterministic coverage chart
./bin/ara1057 serve [--porta 10570]             local map page + API
./bin/ara1057 --version
```

## Tests

```console
$ make check
```

Runs the test suite (core coverage/gaps/capacity, find, validation,
trilingual dictionaries with identical key sets, selector/EN
default/localStorage, linked READMEs, HTTP API), checks that
`assets/grafico.svg` matches the `grafico` command byte for byte, and
runs the demo in the three languages plus the example atlas.

## Privacy

Local and private by design: the server binds only to `127.0.0.1:10570`,
there is no account, no telemetry, no CDN and no external network.
TypeScript on Node 22+ (native type stripping), **zero dependencies** —
only the standard library.

## Honest limits

- **The demo data is fictional.** This atlas knows no official drop-off
  points: it maps only the points you describe, with the materials and
  capacities you give it.
- Always check **official municipal drop-off points**, accepted
  materials and opening hours before you go — points open, move and
  close, and acceptance rules vary by city.
- Coverage counts materials, not distance: a neighborhood can look
  covered while its only point is far from most residents.
- Capacity and collection figures are only as good as the numbers you
  feed in; utilization bands (overloaded ≥ 90%, underused ≤ 20%) are
  simple heuristics, not an operations plan.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
