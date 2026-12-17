// main.ts — CLI of ARA 1057 Recycling Atlas (Atlas de Reciclagem).
//
//   bin/ara1057 demo [--json] [--lang en|pt|es]
//   bin/ara1057 atlas exemplo/ecopontos.json [--json] [--lang en|pt|es]
//   bin/ara1057 find glass [neighborhood]
//   bin/ara1057 grafico [file.svg]
//   bin/ara1057 serve [--porta 10570]
//   bin/ara1057 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analisar, buscarPontos, ErroReciclagem } from "./reciclagem.ts";
import { DEMO, executarDemo, relatorioDemo } from "./demo.ts";
import type { IdiomaRelatorio } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1057 · Recycling Atlas ${VERSAO}
A neighborhood map of recycling drop-off points — local and private.

You describe the drop-off points (ecopontos) you know — neighborhood,
accepted materials, monthly capacity and collection — and the atlas
builds the neighborhood × material coverage grid: coverage per
neighborhood, material gaps, capacity in use, overloaded and
underused points, and where to open or promote collection next.
It knows no official points by itself: no map service, no municipal
database — it reasons only over the data you give it. The demo city
is fictional; always check official drop-off points before you go.

Usage:
  ./bin/ara1057 demo                            offline demo (fictional city)
  ./bin/ara1057 demo --json                     the same demo as JSON
  ./bin/ara1057 demo --lang pt                  demo report in Portuguese (en|pt|es)
  ./bin/ara1057 atlas exemplo/ecopontos.json    map points from a JSON file
  ./bin/ara1057 atlas file.json --json          full analysis as JSON
  ./bin/ara1057 find glass                      demo points accepting glass
  ./bin/ara1057 find oil Centro                 ...in one neighborhood
  ./bin/ara1057 grafico                         print assets/grafico.svg
  ./bin/ara1057 grafico out.svg                 write the chart to out.svg
  ./bin/ara1057 serve                           map at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1057 --version                       version
  ./bin/ara1057 help                            this help

Input JSON: {"neighborhoods":[{"name":"Centro","population":42000}],
"points":[...]} or just an array of points. Each point: id, name,
neighborhood, materials (paper, plastic, glass, metal, electronics,
batteries, oil, organic), and optionally capacityKgMonth,
collectedKgMonth, openDaysPerWeek.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

function idioma(args: string[]): IdiomaRelatorio {
  const v = opcao(args, "--lang") ?? "en";
  if (v !== "en" && v !== "pt" && v !== "es")
    throw new ErroReciclagem("--lang must be en, pt or es");
  return v;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1057 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json")
        ? JSON.stringify(demo, null, 2)
        : relatorioDemo(demo, undefined, idioma(rest)).trimEnd());
    } else if (cmd === "atlas" || cmd === "analyze" || cmd === "analisar") {
      const file = rest.find((a) => !a.startsWith("--") && a !== opcao(rest, "--lang"));
      if (!file) throw new ErroReciclagem("usage: ara1057 atlas <points.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroReciclagem(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const analise = analisar(parsed);
      console.log(rest.includes("--json")
        ? JSON.stringify(analise, null, 2)
        : relatorioDemo(analise, file, idioma(rest)).trimEnd());
    } else if (cmd === "find" || cmd === "buscar") {
      const [material, ...bairroParts] = rest.filter((a) => !a.startsWith("--"));
      if (!material) throw new ErroReciclagem("usage: ara1057 find <material> [neighborhood]");
      const found = buscarPontos(DEMO, material, bairroParts.join(" ") || undefined);
      if (found.length === 0) console.log(`no demo point accepts ${material} there`);
      for (const p of found)
        console.log(`${p.id}  ${p.name} — ${p.neighborhood} · ${p.materials.join(", ")} · use ${p.utilizationPct ?? "—"}% (${p.load})`);
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroReciclagem("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
