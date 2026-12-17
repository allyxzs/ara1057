import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1057", porta: 10570 });
});

test("GET /api/demo returns the fictional city atlas", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.summary.pointCount, 10);
  assert.equal(d.summary.overallCoveragePct, 60.4);
  assert.equal(d.gaps.length, 19);
});

test("POST /api/atlas maps user points", async () => {
  const r = await fetch(`${baseUrl}/api/atlas`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({
      neighborhoods: [{ name: "Centro", population: 42000 }],
      points: [{ id: "Z1", name: "Eco", neighborhood: "Centro",
        materials: ["paper", "glass"], capacityKgMonth: 1000, collectedKgMonth: 950 }],
    }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.neighborhoods[0].coveragePct, 25);
  assert.equal(d.points[0].load, "overloaded");
  assert.ok(d.gaps.some((g: { material: string }) => g.material === "oil"));
});

test("POST /api/atlas rejects invalid JSON and invalid points", async () => {
  const bad = await fetch(`${baseUrl}/api/atlas`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/atlas`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ points: [{ id: "Z", materials: ["paper"] }] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1057"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
