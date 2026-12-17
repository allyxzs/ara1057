# ARA 1057 · Atlas de Reciclagem

[English](README.md) · **Português** · [Español](README.es.md)

![ARA 1057 Atlas de Reciclagem em ação](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1057" width="96">

> Um mapa de bairros dos ecopontos de reciclagem — quais materiais cada
> bairro aceita, onde estão as lacunas e quais pontos estão
> sobrecarregados. Local e privado: mapeia só os pontos que você descreve.

O ARA 1057 transforma uma lista de ecopontos numa **grade de cobertura
bairros × materiais** com 8 materiais — papel, plástico, vidro, metal,
eletrônicos, pilhas e baterias, óleo de cozinha e orgânico. Para cada
bairro mostra cobertura, materiais que faltam, pontos por 10 mil
moradores, capacidade e o quanto está cheio; para cada material, em
quantos bairros ele é aceito. Sinaliza lacunas de material, pontos
sobrecarregados e pouco usados, e bairros sem nenhum ponto (desertos de
reciclagem), e sugere onde abrir, ampliar ou divulgar a coleta.

## Demo

A demo offline é uma cidade fictícia com 6 bairros e 10 ecopontos (data
de referência 2026-12-17):

```console
$ ./bin/ara1057 demo --lang pt
ARA 1057 Atlas de Reciclagem — demo (cidade fictícia) (2026-12-17)
Ecopontos: 10 · bairros: 6 · cobertura geral: 60.4% · lacunas: 19
Capacidade: 71000 kg/mês · coletado: 52850 kg · uso: 74.4%

Cobertura por bairro (melhor primeiro):
  Centro           87.5%  2 pontos  faltam: oil
  Jardim Azul        75%  2 pontos  faltam: electronics, organic
  Campo Limpo      62.5%  2 pontos  faltam: glass, metal, oil
  Vila Nova        62.5%  2 pontos  faltam: batteries, oil, organic
  Porto Velho        50%  1 pontos  faltam: paper, plastic, glass, organic
  Alto da Serra      25%  1 pontos  faltam: paper, metal, electronics, batteries, oil, organic
...
Pontos sobrecarregados: E1, E6, E8 · Pontos pouco usados: nenhum
```

Os relatórios também falam inglês e espanhol: `./bin/ara1057 demo`
(padrão) ou `--lang es`. Descubra onde um material é aceito na cidade da demo:

```console
$ ./bin/ara1057 find oil
E3  Jardim Azul Hub — Jardim Azul · paper, plastic, glass, metal, oil · use 60% (balanced)
E8  Porto Velho Yard — Porto Velho · metal, electronics, oil, batteries · use 90% (overloaded)
```

![Página do mapa de bairros](assets/print.png)

![Gráfico de cobertura por bairro](assets/grafico.svg)

## Mapeie seus próprios pontos

```console
$ ./bin/ara1057 atlas exemplo/ecopontos.json --lang pt
$ ./bin/ara1057 atlas meus-pontos.json --json
```

JSON de entrada: `{"neighborhoods":[{"name":"Centro","population":42000}],
"points":[...]}` ou só um array de pontos. Cada ponto: `id`, `name`,
`neighborhood`, `materials` (paper, plastic, glass, metal, electronics,
batteries, oil, organic — apelidos em português/espanhol como `vidro`,
`óleo`, `pilhas` também funcionam) e, opcionalmente, `capacityKgMonth`,
`collectedKgMonth`, `openDaysPerWeek`. Declarar um bairro sem pontos é
como o atlas mostra um deserto de reciclagem.

## Rode a página do mapa

```console
$ ./bin/ara1057 serve
ARA 1057 Recycling Atlas 1.0.0 at http://127.0.0.1:10570/ (local only)
```

Abra <http://127.0.0.1:10570/> — um mapa de bairros escuro com a grade
de cobertura como herói, cartões por bairro, cobertura por material,
pílulas de lacunas e um formulário para mapear seu próprio ponto. A
interface é **trilíngue** (inglês padrão, português, espanhol) com
seletor EN/PT/ES visível; sua escolha fica salva em `localStorage`.

### API local

| Rota | O que retorna |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1057","porta":10570}` |
| `GET /api/demo` | Análise completa do atlas da cidade fictícia da demo |
| `POST /api/atlas` | Análise do atlas dos pontos em JSON que você enviar |

## Comandos

```console
./bin/ara1057 demo [--json] [--lang en|pt|es]   demo offline (cidade fictícia)
./bin/ara1057 atlas <pontos.json> [--json]      mapeia pontos de um arquivo JSON
./bin/ara1057 find <material> [bairro]          pontos da demo que aceitam o material
./bin/ara1057 grafico [saida.svg]               gráfico determinístico de cobertura
./bin/ara1057 serve [--porta 10570]             página local do mapa + API
./bin/ara1057 --version
```

## Testes

```console
$ make check
```

Roda a suíte de testes (cobertura/lacunas/capacidade do núcleo, busca,
validação, dicionários trilíngues com o mesmo conjunto de chaves,
seletor/inglês padrão/localStorage, READMEs linkados, API HTTP),
confere que `assets/grafico.svg` bate byte a byte com o comando
`grafico` e roda a demo nos três idiomas mais o atlas de exemplo.

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1:10570`,
sem conta, sem telemetria, sem CDN e sem rede externa. TypeScript no
Node 22+ (type stripping nativo), **zero dependências** — só a
biblioteca padrão.

## Limites honestos

- **Os dados da demo são fictícios.** Este atlas não conhece ecopontos
  oficiais: mapeia só os pontos que você descreve, com os materiais e
  capacidades que você informa.
- Confira sempre os **ecopontos oficiais do município**, os materiais
  aceitos e os horários antes de ir — pontos abrem, mudam e fecham, e
  as regras de aceitação variam por cidade.
- A cobertura conta materiais, não distância: um bairro pode parecer
  coberto mesmo com o único ponto longe da maioria dos moradores.
- Capacidade e coleta valem o quanto valem os números que você
  informa; as faixas de uso (sobrecarregado ≥ 90%, pouco usado ≤ 20%)
  são heurísticas simples, não um plano de operação.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
