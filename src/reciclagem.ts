// reciclagem.ts — core of ARA 1057 Recycling Atlas (Atlas de Reciclagem).
// Maps recycling drop-off points (ecopontos) you describe onto a
// neighborhood × material grid: coverage, gaps, capacity and load.
// It knows no official points by itself — it reasons only over the
// data you give it. Pure functions, zero dependencies, testable.

export const MATERIAIS = [
  "paper", "plastic", "glass", "metal",
  "electronics", "batteries", "oil", "organic",
] as const;
export type Material = (typeof MATERIAIS)[number];

export class ErroReciclagem extends Error {}

export interface BairroEntrada {
  name: string;
  population?: number;
}

export interface EcopontoEntrada {
  id: string;
  name: string;
  neighborhood: string;
  materials: string[];
  capacityKgMonth?: number;
  collectedKgMonth?: number;
  openDaysPerWeek?: number;
}

export interface EntradaAtlas {
  neighborhoods?: BairroEntrada[];
  points: EcopontoEntrada[];
  referenceDate?: string;
}

export interface Ecoponto {
  id: string;
  name: string;
  neighborhood: string;
  materials: Material[];
  capacityKgMonth: number;
  collectedKgMonth: number;
  utilizationPct: number | null;
  load: "overloaded" | "busy" | "balanced" | "underused" | "unknown";
  openDaysPerWeek: number | null;
}

export interface Bairro {
  name: string;
  population: number | null;
  pointCount: number;
  pointsPer10k: number | null;
  coveredMaterials: Material[];
  missingMaterials: Material[];
  coveragePct: number;
  band: "good" | "partial" | "weak" | "desert";
  capacityKgMonth: number;
  collectedKgMonth: number;
  utilizationPct: number | null;
  capacityPer1000: number | null;
}

export interface MaterialResumo {
  material: Material;
  pointCount: number;
  neighborhoodsCovered: number;
  neighborhoodCoveragePct: number;
  capacityKgMonth: number;
}

export interface Lacuna {
  neighborhood: string;
  material: Material;
}

export interface Analise {
  referenceDate: string;
  points: Ecoponto[];
  neighborhoods: Bairro[];
  materials: MaterialResumo[];
  /** matrix[neighborhood][material] = number of points accepting it. */
  matrix: Record<string, Record<Material, number>>;
  gaps: Lacuna[];
  summary: {
    referenceDate: string;
    pointCount: number;
    neighborhoodCount: number;
    materialCount: number;
    overallCoveragePct: number;
    gapCount: number;
    totalCapacityKgMonth: number;
    totalCollectedKgMonth: number;
    utilizationPct: number | null;
    overloadedPoints: string[];
    underusedPoints: string[];
    bestNeighborhood: string;
    worstNeighborhood: string;
    mostCoveredMaterial: Material;
    leastCoveredMaterial: Material;
    recommendations: string[];
  };
}

const round1 = (v: number) => Math.round(v * 10) / 10;
const round2 = (v: number) => Math.round(v * 100) / 100;

function ehObjeto(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function texto(v: unknown, campo: string): string {
  if (typeof v !== "string" || v.trim() === "")
    throw new ErroReciclagem(`field "${campo}" must be a non-empty string`);
  return v.trim();
}

function numeroOpcional(v: unknown, campo: string, min: number, max = Infinity): number | null {
  if (v === undefined || v === null) return null;
  if (typeof v !== "number" || !Number.isFinite(v) || v < min || v > max)
    throw new ErroReciclagem(`field "${campo}" must be a number between ${min} and ${max}`);
  return v;
}

export function normalizarMaterial(v: unknown): Material {
  if (typeof v !== "string") throw new ErroReciclagem("each material must be a string");
  const aliases: Record<string, Material> = {
    paper: "paper", papel: "paper", cardboard: "paper", papelao: "paper", "papelão": "paper",
    plastic: "plastic", plastico: "plastic", "plástico": "plastic",
    glass: "glass", vidro: "glass", vidrio: "glass",
    metal: "metal", metals: "metal", metais: "metal",
    electronics: "electronics", electronic: "electronics", eletronicos: "electronics",
    "eletrônicos": "electronics", "electrónicos": "electronics", ewaste: "electronics",
    batteries: "batteries", battery: "batteries", baterias: "batteries", pilhas: "batteries",
    "baterías": "batteries",
    oil: "oil", oleo: "oil", "óleo": "oil", aceite: "oil", cookingOil: "oil",
    organic: "organic", organico: "organic", "orgânico": "organic", "orgánico": "organic",
    compost: "organic",
  };
  const m = aliases[v.trim().toLowerCase()] ?? aliases[v.trim()];
  if (!m)
    throw new ErroReciclagem(
      `unknown material "${v}" (expected one of: ${MATERIAIS.join(", ")})`);
  return m;
}

function normalizarPonto(raw: unknown, i: number): Ecoponto {
  if (!ehObjeto(raw)) throw new ErroReciclagem(`points[${i}] must be an object`);
  const id = texto(raw.id, `points[${i}].id`);
  const name = texto(raw.name, `points[${i}].name`);
  const neighborhood = texto(raw.neighborhood, `points[${i}].neighborhood`);
  if (!Array.isArray(raw.materials) || raw.materials.length === 0)
    throw new ErroReciclagem(`points[${i}].materials must be a non-empty array`);
  const materials = [...new Set(raw.materials.map(normalizarMaterial))];
  const capacity = numeroOpcional(raw.capacityKgMonth, `points[${i}].capacityKgMonth`, 0) ?? 0;
  const collected = numeroOpcional(raw.collectedKgMonth, `points[${i}].collectedKgMonth`, 0) ?? 0;
  const openDays = numeroOpcional(raw.openDaysPerWeek, `points[${i}].openDaysPerWeek`, 0, 7);
  const utilizationPct = capacity > 0 ? round1((collected / capacity) * 100) : null;
  const load: Ecoponto["load"] =
    utilizationPct === null ? "unknown"
    : utilizationPct >= 90 ? "overloaded"
    : utilizationPct >= 70 ? "busy"
    : utilizationPct <= 20 ? "underused"
    : "balanced";
  return {
    id, name, neighborhood, materials,
    capacityKgMonth: capacity, collectedKgMonth: collected,
    utilizationPct, load, openDaysPerWeek: openDays,
  };
}

export function analisar(entrada: unknown, dataReferencia = "2026-12-17"): Analise {
  let rawPoints: unknown;
  let rawBairros: unknown = [];
  let referenceDate = dataReferencia;
  if (Array.isArray(entrada)) {
    rawPoints = entrada;
  } else if (ehObjeto(entrada)) {
    rawPoints = entrada.points;
    rawBairros = entrada.neighborhoods ?? [];
    if (typeof entrada.referenceDate === "string" && entrada.referenceDate.trim())
      referenceDate = entrada.referenceDate.trim();
  } else {
    throw new ErroReciclagem('input must be an array of points or {"points":[...]}');
  }
  if (!Array.isArray(rawPoints) || rawPoints.length === 0)
    throw new ErroReciclagem('"points" must be a non-empty array');
  if (!Array.isArray(rawBairros))
    throw new ErroReciclagem('"neighborhoods" must be an array when given');

  const points = rawPoints.map(normalizarPonto);
  const ids = new Set<string>();
  for (const p of points) {
    if (ids.has(p.id)) throw new ErroReciclagem(`duplicate point id "${p.id}"`);
    ids.add(p.id);
  }

  // Neighborhoods: declared ones first (they may have zero points — a
  // recycling desert the atlas must show), then any named by points.
  const population = new Map<string, number | null>();
  rawBairros.forEach((b, i) => {
    if (!ehObjeto(b)) throw new ErroReciclagem(`neighborhoods[${i}] must be an object`);
    const name = texto(b.name, `neighborhoods[${i}].name`);
    if (population.has(name)) throw new ErroReciclagem(`duplicate neighborhood "${name}"`);
    population.set(name, numeroOpcional(b.population, `neighborhoods[${i}].population`, 0));
  });
  for (const p of points) if (!population.has(p.neighborhood)) population.set(p.neighborhood, null);

  const matrix: Analise["matrix"] = {};
  for (const name of population.keys()) {
    matrix[name] = Object.fromEntries(MATERIAIS.map((m) => [m, 0])) as Record<Material, number>;
  }
  for (const p of points) for (const m of p.materials) matrix[p.neighborhood][m] += 1;

  const neighborhoods: Bairro[] = [...population.entries()].map(([name, pop]) => {
    const own = points.filter((p) => p.neighborhood === name);
    const covered = MATERIAIS.filter((m) => matrix[name][m] > 0);
    const missing = MATERIAIS.filter((m) => matrix[name][m] === 0);
    const coveragePct = round1((covered.length / MATERIAIS.length) * 100);
    const capacity = own.reduce((s, p) => s + p.capacityKgMonth, 0);
    const collected = own.reduce((s, p) => s + p.collectedKgMonth, 0);
    return {
      name,
      population: pop,
      pointCount: own.length,
      pointsPer10k: pop && pop > 0 ? round2((own.length / pop) * 10000) : null,
      coveredMaterials: covered,
      missingMaterials: missing,
      coveragePct,
      band: own.length === 0 ? "desert" : coveragePct >= 75 ? "good" : coveragePct >= 50 ? "partial" : "weak",
      capacityKgMonth: capacity,
      collectedKgMonth: collected,
      utilizationPct: capacity > 0 ? round1((collected / capacity) * 100) : null,
      capacityPer1000: pop && pop > 0 ? round1((capacity / pop) * 1000) : null,
    };
  }).sort((a, b) => b.coveragePct - a.coveragePct || a.name.localeCompare(b.name));

  const materials: MaterialResumo[] = MATERIAIS.map((material) => {
    const own = points.filter((p) => p.materials.includes(material));
    const covered = [...population.keys()].filter((n) => matrix[n][material] > 0).length;
    return {
      material,
      pointCount: own.length,
      neighborhoodsCovered: covered,
      neighborhoodCoveragePct: round1((covered / population.size) * 100),
      capacityKgMonth: own.reduce((s, p) => s + p.capacityKgMonth, 0),
    };
  });

  const gaps: Lacuna[] = [];
  for (const b of neighborhoods)
    for (const material of b.missingMaterials) gaps.push({ neighborhood: b.name, material });

  const totalCapacity = points.reduce((s, p) => s + p.capacityKgMonth, 0);
  const totalCollected = points.reduce((s, p) => s + p.collectedKgMonth, 0);
  const cells = neighborhoods.length * MATERIAIS.length;
  const filled = cells - gaps.length;
  const byMaterialCoverage = [...materials].sort(
    (a, b) => b.neighborhoodCoveragePct - a.neighborhoodCoveragePct || b.pointCount - a.pointCount);
  const overloaded = points.filter((p) => p.load === "overloaded").map((p) => p.id);
  const underused = points.filter((p) => p.load === "underused").map((p) => p.id);

  const recommendations: string[] = [];
  if (neighborhoods.some((b) => b.band === "desert")) recommendations.push("open-point-in-desert");
  if (gaps.length > 0) recommendations.push("fill-material-gaps");
  if (overloaded.length > 0) recommendations.push("relieve-overloaded-points");
  if (underused.length > 0) recommendations.push("promote-underused-points");
  if (materials.some((m) => m.pointCount === 0)) recommendations.push("add-missing-material");
  if (recommendations.length === 0) recommendations.push("keep-atlas-updated");

  return {
    referenceDate,
    points,
    neighborhoods,
    materials,
    matrix,
    gaps,
    summary: {
      referenceDate,
      pointCount: points.length,
      neighborhoodCount: neighborhoods.length,
      materialCount: MATERIAIS.length,
      overallCoveragePct: round1((filled / cells) * 100),
      gapCount: gaps.length,
      totalCapacityKgMonth: totalCapacity,
      totalCollectedKgMonth: totalCollected,
      utilizationPct: totalCapacity > 0 ? round1((totalCollected / totalCapacity) * 100) : null,
      overloadedPoints: overloaded,
      underusedPoints: underused,
      bestNeighborhood: neighborhoods[0].name,
      worstNeighborhood: neighborhoods[neighborhoods.length - 1].name,
      mostCoveredMaterial: byMaterialCoverage[0].material,
      leastCoveredMaterial: byMaterialCoverage[byMaterialCoverage.length - 1].material,
      recommendations,
    },
  };
}

/** Find points accepting a material, optionally inside one neighborhood. */
export function buscarPontos(
  entrada: unknown, material: string, neighborhood?: string,
): Ecoponto[] {
  const m = normalizarMaterial(material);
  const a = analisar(entrada);
  return a.points
    .filter((p) => p.materials.includes(m))
    .filter((p) => !neighborhood || p.neighborhood.toLowerCase() === neighborhood.toLowerCase())
    .sort((x, y) => (x.utilizationPct ?? 999) - (y.utilizationPct ?? 999));
}
