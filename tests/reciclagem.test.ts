import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, buscarPontos, ErroReciclagem, MATERIAIS } from "../src/reciclagem.ts";
import { DEMO, executarDemo, relatorioDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("demo city: coverage, gaps and capacity are the documented values", () => {
  const a = executarDemo();
  assert.equal(a.summary.pointCount, 10);
  assert.equal(a.summary.neighborhoodCount, 6);
  assert.equal(a.summary.materialCount, 8);
  assert.equal(a.summary.overallCoveragePct, 60.4);
  assert.equal(a.summary.gapCount, 19);
  assert.equal(a.summary.totalCapacityKgMonth, 71000);
  assert.equal(a.summary.totalCollectedKgMonth, 52850);
  assert.equal(a.summary.utilizationPct, 74.4);
  assert.equal(a.summary.bestNeighborhood, "Centro");
  assert.equal(a.summary.worstNeighborhood, "Alto da Serra");
  assert.equal(a.summary.mostCoveredMaterial, "plastic");
  assert.equal(a.summary.leastCoveredMaterial, "organic");
  assert.deepEqual(a.summary.overloadedPoints, ["E1", "E6", "E8"]);
  assert.deepEqual(a.summary.underusedPoints, []);
});

test("neighborhood coverage and missing materials", () => {
  const a = executarDemo();
  const centro = a.neighborhoods.find((b) => b.name === "Centro")!;
  assert.equal(centro.coveragePct, 87.5);
  assert.equal(centro.band, "good");
  assert.deepEqual(centro.missingMaterials, ["oil"]);
  assert.equal(centro.pointCount, 2);
  const serra = a.neighborhoods.find((b) => b.name === "Alto da Serra")!;
  assert.equal(serra.coveragePct, 25);
  assert.equal(serra.band, "weak");
  assert.equal(serra.missingMaterials.length, 6);
  assert.equal(a.matrix["Centro"].paper, 2);
  assert.equal(a.matrix["Centro"].oil, 0);
  assert.ok(a.gaps.some((g) => g.neighborhood === "Centro" && g.material === "oil"));
});

test("material coverage across neighborhoods", () => {
  const a = executarDemo();
  const plastic = a.materials.find((m) => m.material === "plastic")!;
  assert.equal(plastic.neighborhoodsCovered, 5);
  assert.equal(plastic.neighborhoodCoveragePct, 83.3);
  const organic = a.materials.find((m) => m.material === "organic")!;
  assert.equal(organic.pointCount, 2);
  assert.equal(organic.neighborhoodCoveragePct, 33.3);
  assert.deepEqual(a.materials.map((m) => m.material), [...MATERIAIS]);
});

test("declared neighborhood with no points is a recycling desert", () => {
  const a = analisar({
    neighborhoods: [{ name: "Nowhere", population: 9000 }, { name: "Somewhere", population: 10000 }],
    points: [{ id: "P1", name: "Only Point", neighborhood: "Somewhere", materials: ["paper"] }],
  });
  const desert = a.neighborhoods.find((b) => b.name === "Nowhere")!;
  assert.equal(desert.band, "desert");
  assert.equal(desert.coveragePct, 0);
  assert.equal(desert.missingMaterials.length, 8);
  assert.equal(a.summary.worstNeighborhood, "Nowhere");
  assert.ok(a.summary.recommendations.includes("open-point-in-desert"));
});

test("load bands from capacity use", () => {
  const a = analisar([
    { id: "A", name: "Full", neighborhood: "N", materials: ["glass"], capacityKgMonth: 100, collectedKgMonth: 95 },
    { id: "B", name: "Empty", neighborhood: "N", materials: ["glass"], capacityKgMonth: 100, collectedKgMonth: 10 },
    { id: "C", name: "NoCap", neighborhood: "N", materials: ["metal"] },
  ]);
  assert.equal(a.points[0].load, "overloaded");
  assert.equal(a.points[1].load, "underused");
  assert.equal(a.points[2].load, "unknown");
  assert.equal(a.points[2].utilizationPct, null);
});

test("find points by material and neighborhood, least loaded first", () => {
  const oil = buscarPontos(DEMO, "oil");
  assert.deepEqual(oil.map((p) => p.id), ["E3", "E8"]);
  const glassCentro = buscarPontos(DEMO, "vidro", "centro");
  assert.deepEqual(glassCentro.map((p) => p.id).sort(), ["E1", "E2"]);
  assert.equal(buscarPontos(DEMO, "organic", "Porto Velho").length, 0);
});

test("material aliases in pt/es normalize to the canonical set", () => {
  const a = analisar([
    { id: "A", name: "Ponto", neighborhood: "Bairro", materials: ["papel", "vidrio", "óleo", "pilhas"] },
  ]);
  assert.deepEqual(a.points[0].materials, ["paper", "glass", "oil", "batteries"]);
});

test("validation rejects bad input with ErroReciclagem", () => {
  assert.throws(() => analisar([]), ErroReciclagem);
  assert.throws(() => analisar({ points: [] }), ErroReciclagem);
  assert.throws(() => analisar([{ id: "A", name: "x", neighborhood: "N", materials: ["uranium"] }]), ErroReciclagem);
  assert.throws(() => analisar([{ id: "A", name: "x", neighborhood: "N", materials: [] }]), ErroReciclagem);
  assert.throws(() => analisar([
    { id: "A", name: "x", neighborhood: "N", materials: ["paper"] },
    { id: "A", name: "y", neighborhood: "N", materials: ["glass"] },
  ]), ErroReciclagem);
  assert.throws(() => analisar([
    { id: "A", name: "x", neighborhood: "N", materials: ["paper"], capacityKgMonth: -5 },
  ]), ErroReciclagem);
  assert.throws(() => analisar("nope"), ErroReciclagem);
});

test("demo and chart are deterministic; report speaks en/pt/es", () => {
  assert.deepEqual(executarDemo(), executarDemo());
  assert.equal(gerarGrafico(), gerarGrafico());
  assert.ok(gerarGrafico().includes("ARA 1057"));
  assert.ok(relatorioDemo(executarDemo(), undefined, "en").includes("Recycling Atlas"));
  assert.ok(relatorioDemo(executarDemo(), undefined, "pt").includes("Atlas de Reciclagem"));
  assert.ok(relatorioDemo(executarDemo(), undefined, "es").includes("Atlas de Reciclaje"));
  assert.ok(relatorioDemo().includes("60.4%"));
});
