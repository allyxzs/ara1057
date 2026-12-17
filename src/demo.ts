// demo.ts — deterministic offline demo: a fictional city with 6
// neighborhoods and 10 drop-off points, fixed reference date.
// Report text is trilingual (en default, pt, es) via --lang.
import { analisar, MATERIAIS } from "./reciclagem.ts";
import type { Analise, EntradaAtlas } from "./reciclagem.ts";

export const DATA_REFERENCIA = "2026-12-17";

export const DEMO: EntradaAtlas = {
  referenceDate: DATA_REFERENCIA,
  neighborhoods: [
    { name: "Centro", population: 42000 },
    { name: "Jardim Azul", population: 28000 },
    { name: "Vila Nova", population: 35000 },
    { name: "Alto da Serra", population: 18000 },
    { name: "Porto Velho", population: 24000 },
    { name: "Campo Limpo", population: 31000 },
  ],
  points: [
    { id: "E1", name: "Central Eco Station", neighborhood: "Centro", materials: ["paper", "plastic", "glass", "metal", "electronics", "batteries"], capacityKgMonth: 18000, collectedKgMonth: 16200, openDaysPerWeek: 6 },
    { id: "E2", name: "Market Drop-off", neighborhood: "Centro", materials: ["paper", "plastic", "glass", "organic"], capacityKgMonth: 6000, collectedKgMonth: 3900, openDaysPerWeek: 7 },
    { id: "E3", name: "Jardim Azul Hub", neighborhood: "Jardim Azul", materials: ["paper", "plastic", "glass", "metal", "oil"], capacityKgMonth: 9000, collectedKgMonth: 5400, openDaysPerWeek: 5 },
    { id: "E4", name: "School Collection", neighborhood: "Jardim Azul", materials: ["paper", "plastic", "batteries"], capacityKgMonth: 2000, collectedKgMonth: 700, openDaysPerWeek: 5 },
    { id: "E5", name: "Vila Nova Depot", neighborhood: "Vila Nova", materials: ["paper", "plastic", "metal", "electronics"], capacityKgMonth: 11000, collectedKgMonth: 8800, openDaysPerWeek: 6 },
    { id: "E6", name: "Vila Nova Glass Bank", neighborhood: "Vila Nova", materials: ["glass"], capacityKgMonth: 3000, collectedKgMonth: 2700, openDaysPerWeek: 7 },
    { id: "E7", name: "Serra Lookout Point", neighborhood: "Alto da Serra", materials: ["plastic", "glass"], capacityKgMonth: 2500, collectedKgMonth: 1000, openDaysPerWeek: 3 },
    { id: "E8", name: "Porto Velho Yard", neighborhood: "Porto Velho", materials: ["metal", "electronics", "oil", "batteries"], capacityKgMonth: 13000, collectedKgMonth: 11700, openDaysPerWeek: 6 },
    { id: "E9", name: "Campo Limpo Market", neighborhood: "Campo Limpo", materials: ["paper", "plastic", "organic"], capacityKgMonth: 5000, collectedKgMonth: 2000, openDaysPerWeek: 6 },
    { id: "E10", name: "Campo Limpo Library Box", neighborhood: "Campo Limpo", materials: ["paper", "batteries", "electronics"], capacityKgMonth: 1500, collectedKgMonth: 450, openDaysPerWeek: 5 },
  ],
};

export function executarDemo(): Analise {
  return analisar(DEMO, DATA_REFERENCIA);
}

export type IdiomaRelatorio = "en" | "pt" | "es";

const TEXTOS = {
  en: {
    title: "ARA 1057 Recycling Atlas", demo: "demo (fictional city)",
    points: "Drop-off points", neighborhoods: "neighborhoods", coverage: "overall coverage",
    gaps: "gaps", capacity: "Capacity", collected: "collected", utilization: "utilization", kgMonth: "kg/month",
    perNeighborhood: "Coverage by neighborhood (best first):",
    pts: "pts", missing: "missing", none: "none",
    perMaterial: "Material coverage across neighborhoods:",
    best: "Best covered", worst: "Worst covered",
    most: "Most available material", least: "Least available material",
    overloaded: "Overloaded points", underused: "Underused points",
    recommendations: "Recommendations",
    note: ["Note: fictional data in the demo — check official municipal",
      "drop-off points, accepted materials and opening hours before",
      "you go. This atlas maps only the data you give it."],
    rec: {
      "open-point-in-desert": "open a point in neighborhoods with none",
      "fill-material-gaps": "fill the material gaps neighborhood by neighborhood",
      "relieve-overloaded-points": "relieve overloaded points (extra pickup or capacity)",
      "promote-underused-points": "promote underused points to nearby residents",
      "add-missing-material": "add collection for materials with no point at all",
      "keep-atlas-updated": "keep the atlas updated as points change",
    } as Record<string, string>,
  },
  pt: {
    title: "ARA 1057 Atlas de Reciclagem", demo: "demo (cidade fictícia)",
    points: "Ecopontos", neighborhoods: "bairros", coverage: "cobertura geral",
    gaps: "lacunas", capacity: "Capacidade", collected: "coletado", utilization: "uso", kgMonth: "kg/mês",
    perNeighborhood: "Cobertura por bairro (melhor primeiro):",
    pts: "pontos", missing: "faltam", none: "nenhum",
    perMaterial: "Cobertura de cada material entre os bairros:",
    best: "Bairro mais coberto", worst: "Bairro menos coberto",
    most: "Material mais disponível", least: "Material menos disponível",
    overloaded: "Pontos sobrecarregados", underused: "Pontos pouco usados",
    recommendations: "Recomendações",
    note: ["Nota: dados fictícios na demo — confira os ecopontos oficiais",
      "do município, os materiais aceitos e os horários antes de ir.",
      "Este atlas mapeia só os dados que você fornece."],
    rec: {
      "open-point-in-desert": "abrir um ponto nos bairros sem nenhum",
      "fill-material-gaps": "preencher as lacunas de materiais bairro a bairro",
      "relieve-overloaded-points": "aliviar os pontos sobrecarregados (coleta extra ou capacidade)",
      "promote-underused-points": "divulgar os pontos pouco usados aos moradores próximos",
      "add-missing-material": "criar coleta para materiais sem nenhum ponto",
      "keep-atlas-updated": "manter o atlas atualizado conforme os pontos mudam",
    } as Record<string, string>,
  },
  es: {
    title: "ARA 1057 Atlas de Reciclaje", demo: "demo (ciudad ficticia)",
    points: "Puntos limpios", neighborhoods: "barrios", coverage: "cobertura general",
    gaps: "vacíos", capacity: "Capacidad", collected: "recogido", utilization: "uso", kgMonth: "kg/mes",
    perNeighborhood: "Cobertura por barrio (mejor primero):",
    pts: "puntos", missing: "faltan", none: "ninguno",
    perMaterial: "Cobertura de cada material entre los barrios:",
    best: "Barrio mejor cubierto", worst: "Barrio peor cubierto",
    most: "Material más disponible", least: "Material menos disponible",
    overloaded: "Puntos sobrecargados", underused: "Puntos poco usados",
    recommendations: "Recomendaciones",
    note: ["Nota: datos ficticios en la demo — verifica los puntos oficiales",
      "del municipio, los materiales aceptados y los horarios antes de ir.",
      "Este atlas mapea solo los datos que tú le das."],
    rec: {
      "open-point-in-desert": "abrir un punto en los barrios sin ninguno",
      "fill-material-gaps": "rellenar los vacíos de materiales barrio a barrio",
      "relieve-overloaded-points": "aliviar los puntos sobrecargados (recogida extra o capacidad)",
      "promote-underused-points": "promocionar los puntos poco usados entre los vecinos",
      "add-missing-material": "crear recogida para materiales sin ningún punto",
      "keep-atlas-updated": "mantener el atlas actualizado cuando cambien los puntos",
    } as Record<string, string>,
  },
} as const;

export function relatorioDemo(
  a: Analise = executarDemo(), titulo?: string, lang: IdiomaRelatorio = "en",
): string {
  const t = TEXTOS[lang];
  const s = a.summary;
  const lines = [
    `${t.title} — ${titulo ?? t.demo} (${s.referenceDate})`,
    `${t.points}: ${s.pointCount} · ${t.neighborhoods}: ${s.neighborhoodCount} · ${t.coverage}: ${s.overallCoveragePct}% · ${t.gaps}: ${s.gapCount}`,
    `${t.capacity}: ${s.totalCapacityKgMonth} ${t.kgMonth} · ${t.collected}: ${s.totalCollectedKgMonth} kg · ${t.utilization}: ${s.utilizationPct ?? "—"}%`,
    "",
    t.perNeighborhood,
    ...a.neighborhoods.map((b) =>
      `  ${b.name.padEnd(15)} ${String(b.coveragePct).padStart(5)}%  ${b.pointCount} ${t.pts}  ${t.missing}: ${b.missingMaterials.join(", ") || t.none}`),
    "",
    t.perMaterial,
    ...a.materials.map((m) =>
      `  ${m.material.padEnd(12)} ${String(m.neighborhoodCoveragePct).padStart(5)}%  ${m.pointCount} ${t.pts}`),
    "",
    `${t.best}: ${s.bestNeighborhood} · ${t.worst}: ${s.worstNeighborhood}`,
    `${t.most}: ${s.mostCoveredMaterial} · ${t.least}: ${s.leastCoveredMaterial}`,
    `${t.overloaded}: ${s.overloadedPoints.join(", ") || t.none} · ${t.underused}: ${s.underusedPoints.join(", ") || t.none}`,
    `${t.recommendations}: ${s.recommendations.map((r) => t.rec[r] ?? r).join("; ")}`,
    ...t.note,
  ];
  return lines.join("\n") + "\n";
}

export { MATERIAIS };
