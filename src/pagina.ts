// pagina.ts — trilingual neighborhood recycling map (EN default, PT, ES).
// Hero component: the neighborhood × material coverage grid. Every UI
// string comes from DICIONARIOS; all three languages share the exact
// same key set (enforced by tests/i18n.test.ts). Preference is saved
// in localStorage; English is the default with no saved choice.

export const DICIONARIOS = {
  en: {
    title: "Recycling Atlas",
    subtitle: "A neighborhood map of recycling drop-off points: which materials each district accepts, where the gaps are and which points are overloaded.",
    badge: "Neighborhood map · local only",
    gridTitle: "Coverage grid — neighborhoods × materials",
    gridHint: "A filled cell shows how many points accept that material there; an empty cell is a gap.",
    coverage: "Overall coverage",
    pointCount: "Drop-off points",
    neighborhoodCount: "Neighborhoods",
    gapCount: "Material gaps",
    capacityUse: "Capacity in use",
    neighborhoods: "Neighborhoods, best covered first",
    points: "points",
    missing: "Missing",
    noneMissing: "nothing missing",
    population: "Population",
    per10k: "points / 10k residents",
    capacity: "Capacity",
    collected: "Collected",
    materialsTitle: "Materials across the city",
    ofNeighborhoods: "of neighborhoods",
    gapsTitle: "Gaps to fill",
    noGaps: "No gaps: every neighborhood accepts every material.",
    summary: "City summary",
    best: "Best covered neighborhood",
    worst: "Worst covered neighborhood",
    mostMaterial: "Most available material",
    leastMaterial: "Least available material",
    overloaded: "Overloaded points",
    underused: "Underused points",
    none: "none",
    recommendations: "Recommended next steps",
    loadDemo: "Reload demo city",
    addTitle: "Map your own drop-off point",
    addHint: "Describe one real point you know; nothing leaves this machine.",
    fName: "Point name", fNeighborhood: "Neighborhood", fPopulation: "Neighborhood population",
    fMaterials: "Materials (comma separated)", fCapacity: "Capacity (kg/month)",
    fCollected: "Collected (kg/month)",
    analyze: "Map this point",
    result: "Result",
    resultCoverage: "Neighborhood coverage",
    error: "Could not map it. Check the values and materials and try again.",
    loading: "Loading the demo city…",
    band_good: "Well covered", band_partial: "Partial", band_weak: "Weak", band_desert: "No points",
    load_overloaded: "Overloaded", load_busy: "Busy", load_balanced: "Balanced",
    load_underused: "Underused", load_unknown: "Load unknown",
    mat_paper: "Paper", mat_plastic: "Plastic", mat_glass: "Glass", mat_metal: "Metal",
    mat_electronics: "Electronics", mat_batteries: "Batteries", mat_oil: "Cooking oil",
    mat_organic: "Organic",
    rec_desert: "Open a drop-off point in neighborhoods that have none.",
    rec_gaps: "Fill the material gaps neighborhood by neighborhood.",
    rec_overloaded: "Relieve overloaded points with extra pickup or capacity.",
    rec_underused: "Promote underused points to nearby residents.",
    rec_missing: "Add collection for materials with no point at all.",
    rec_keep: "Keep the atlas updated as points open, move or close.",
    limits: "Honest limits: the demo city is fictional. This atlas maps only the points you describe — it does not know official drop-off points. Always check official municipal points, accepted materials and opening hours before you go.",
    footer: "ARA 1057 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
    kgMonth: "kg/month",
  },
  pt: {
    title: "Atlas de Reciclagem",
    subtitle: "Um mapa de bairros dos ecopontos de reciclagem: quais materiais cada bairro aceita, onde estão as lacunas e quais pontos estão sobrecarregados.",
    badge: "Mapa de bairros · só local",
    gridTitle: "Grade de cobertura — bairros × materiais",
    gridHint: "Célula cheia mostra quantos pontos aceitam aquele material ali; célula vazia é uma lacuna.",
    coverage: "Cobertura geral",
    pointCount: "Ecopontos",
    neighborhoodCount: "Bairros",
    gapCount: "Lacunas de material",
    capacityUse: "Capacidade em uso",
    neighborhoods: "Bairros, do mais coberto ao menos",
    points: "pontos",
    missing: "Faltam",
    noneMissing: "não falta nada",
    population: "População",
    per10k: "pontos / 10 mil moradores",
    capacity: "Capacidade",
    collected: "Coletado",
    materialsTitle: "Materiais na cidade toda",
    ofNeighborhoods: "dos bairros",
    gapsTitle: "Lacunas para preencher",
    noGaps: "Sem lacunas: todo bairro aceita todo material.",
    summary: "Resumo da cidade",
    best: "Bairro mais coberto",
    worst: "Bairro menos coberto",
    mostMaterial: "Material mais disponível",
    leastMaterial: "Material menos disponível",
    overloaded: "Pontos sobrecarregados",
    underused: "Pontos pouco usados",
    none: "nenhum",
    recommendations: "Próximos passos recomendados",
    loadDemo: "Recarregar cidade da demo",
    addTitle: "Mapeie seu próprio ecoponto",
    addHint: "Descreva um ponto real que você conhece; nada sai desta máquina.",
    fName: "Nome do ponto", fNeighborhood: "Bairro", fPopulation: "População do bairro",
    fMaterials: "Materiais (separados por vírgula)", fCapacity: "Capacidade (kg/mês)",
    fCollected: "Coletado (kg/mês)",
    analyze: "Mapear este ponto",
    result: "Resultado",
    resultCoverage: "Cobertura do bairro",
    error: "Não foi possível mapear. Confira os valores e materiais e tente de novo.",
    loading: "Carregando a cidade da demo…",
    band_good: "Bem coberto", band_partial: "Parcial", band_weak: "Fraco", band_desert: "Sem pontos",
    load_overloaded: "Sobrecarregado", load_busy: "Movimentado", load_balanced: "Equilibrado",
    load_underused: "Pouco usado", load_unknown: "Uso desconhecido",
    mat_paper: "Papel", mat_plastic: "Plástico", mat_glass: "Vidro", mat_metal: "Metal",
    mat_electronics: "Eletrônicos", mat_batteries: "Pilhas e baterias", mat_oil: "Óleo de cozinha",
    mat_organic: "Orgânico",
    rec_desert: "Abra um ecoponto nos bairros que não têm nenhum.",
    rec_gaps: "Preencha as lacunas de materiais bairro a bairro.",
    rec_overloaded: "Alivie os pontos sobrecarregados com coleta extra ou mais capacidade.",
    rec_underused: "Divulgue os pontos pouco usados aos moradores próximos.",
    rec_missing: "Crie coleta para materiais sem nenhum ponto.",
    rec_keep: "Mantenha o atlas atualizado conforme pontos abrem, mudam ou fecham.",
    limits: "Limites honestos: a cidade da demo é fictícia. Este atlas mapeia só os pontos que você descreve — ele não conhece os ecopontos oficiais. Confira sempre os pontos oficiais do município, os materiais aceitos e os horários antes de ir.",
    footer: "ARA 1057 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
    kgMonth: "kg/mês",
  },
  es: {
    title: "Atlas de Reciclaje",
    subtitle: "Un mapa de barrios de los puntos limpios de reciclaje: qué materiales acepta cada barrio, dónde están los vacíos y qué puntos están sobrecargados.",
    badge: "Mapa de barrios · solo local",
    gridTitle: "Cuadrícula de cobertura — barrios × materiales",
    gridHint: "Una celda llena muestra cuántos puntos aceptan ese material allí; una celda vacía es un vacío.",
    coverage: "Cobertura general",
    pointCount: "Puntos limpios",
    neighborhoodCount: "Barrios",
    gapCount: "Vacíos de material",
    capacityUse: "Capacidad en uso",
    neighborhoods: "Barrios, del mejor cubierto al peor",
    points: "puntos",
    missing: "Faltan",
    noneMissing: "no falta nada",
    population: "Población",
    per10k: "puntos / 10 mil habitantes",
    capacity: "Capacidad",
    collected: "Recogido",
    materialsTitle: "Materiales en toda la ciudad",
    ofNeighborhoods: "de los barrios",
    gapsTitle: "Vacíos por rellenar",
    noGaps: "Sin vacíos: cada barrio acepta cada material.",
    summary: "Resumen de la ciudad",
    best: "Barrio mejor cubierto",
    worst: "Barrio peor cubierto",
    mostMaterial: "Material más disponible",
    leastMaterial: "Material menos disponible",
    overloaded: "Puntos sobrecargados",
    underused: "Puntos poco usados",
    none: "ninguno",
    recommendations: "Próximos pasos recomendados",
    loadDemo: "Recargar ciudad de la demo",
    addTitle: "Mapea tu propio punto limpio",
    addHint: "Describe un punto real que conozcas; nada sale de esta máquina.",
    fName: "Nombre del punto", fNeighborhood: "Barrio", fPopulation: "Población del barrio",
    fMaterials: "Materiales (separados por comas)", fCapacity: "Capacidad (kg/mes)",
    fCollected: "Recogido (kg/mes)",
    analyze: "Mapear este punto",
    result: "Resultado",
    resultCoverage: "Cobertura del barrio",
    error: "No se pudo mapear. Revisa los valores y materiales e inténtalo de nuevo.",
    loading: "Cargando la ciudad de la demo…",
    band_good: "Bien cubierto", band_partial: "Parcial", band_weak: "Débil", band_desert: "Sin puntos",
    load_overloaded: "Sobrecargado", load_busy: "Concurrido", load_balanced: "Equilibrado",
    load_underused: "Poco usado", load_unknown: "Uso desconocido",
    mat_paper: "Papel", mat_plastic: "Plástico", mat_glass: "Vidrio", mat_metal: "Metal",
    mat_electronics: "Electrónicos", mat_batteries: "Pilas y baterías", mat_oil: "Aceite de cocina",
    mat_organic: "Orgánico",
    rec_desert: "Abre un punto limpio en los barrios que no tienen ninguno.",
    rec_gaps: "Rellena los vacíos de materiales barrio a barrio.",
    rec_overloaded: "Alivia los puntos sobrecargados con recogida extra o más capacidad.",
    rec_underused: "Promociona los puntos poco usados entre los vecinos cercanos.",
    rec_missing: "Crea recogida para materiales sin ningún punto.",
    rec_keep: "Mantén el atlas actualizado cuando los puntos abran, se muevan o cierren.",
    limits: "Límites honestos: la ciudad de la demo es ficticia. Este atlas mapea solo los puntos que tú describes — no conoce los puntos oficiales. Verifica siempre los puntos oficiales del municipio, los materiales aceptados y los horarios antes de ir.",
    footer: "ARA 1057 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
    kgMonth: "kg/mes",
  },
} as const;

export type Idioma = keyof typeof DICIONARIOS;

const MATS = ["paper", "plastic", "glass", "metal", "electronics", "batteries", "oil", "organic"];

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1057 · Recycling Atlas</title>
<style>
:root{--bg:#060d18;--panel:rgba(13,30,52,.72);--panel2:rgba(17,42,70,.6);--line:#1d3d5f;--blue:#4da3ff;--blue2:#2563eb;--text:#e3f0ff;--muted:#93b4d4;--amber:#fbbf24;--red:#f87171;--yellow:#facc15;--green:#4ade80}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 500px at 85% -10%,#12325c 0,transparent 60%),radial-gradient(700px 420px at -10% 30%,#0b2242 0,transparent 55%),var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;justify-content:space-between}
.brand{display:flex;gap:16px;align-items:center;min-width:min(100%,340px);flex:1}
.pin{flex:0 0 58px;height:74px;position:relative}
.pin:before{content:"";position:absolute;left:7px;top:0;width:44px;height:44px;border-radius:50% 50% 50% 4px;transform:rotate(-45deg);background:linear-gradient(145deg,rgba(77,163,255,.5),rgba(37,99,235,.15));border:2px solid var(--blue);box-shadow:0 0 26px rgba(77,163,255,.5)}
.pin:after{content:"";position:absolute;left:22px;top:15px;width:14px;height:14px;border-radius:50%;background:var(--blue)}
h1{margin:0;font-size:clamp(28px,5vw,44px);letter-spacing:-.02em}h1 .n{color:var(--blue)}
.sub{color:var(--muted);max-width:640px;margin:6px 0 0;line-height:1.45}
.pill{display:inline-block;margin-top:10px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;color:var(--blue);font-size:12.5px;background:var(--panel)}
.langs{display:flex;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:14px}
.langs button.on{background:var(--blue);color:#04182e}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:14px;margin:24px 0}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:16px 18px;backdrop-filter:blur(8px)}
.stat .v{font-size:36px;font-weight:800;color:var(--blue);line-height:1}
.stat .k{color:var(--muted);font-size:13px;margin-top:6px}
h2{font-size:20px;margin:26px 0 12px}
.map{background:linear-gradient(160deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:22px;padding:18px;overflow-x:auto}
.mapgrid{display:grid;gap:7px;min-width:min(100%,640px)}
.cell{border-radius:12px;padding:9px 6px;text-align:center;font-weight:800;font-size:15px;border:1px solid var(--line);background:rgba(6,13,24,.55);color:var(--muted)}
.cell.on{background:linear-gradient(145deg,rgba(77,163,255,.85),rgba(37,99,235,.65));color:#eaf5ff;border-color:var(--blue);box-shadow:0 0 14px rgba(77,163,255,.35)}
.cell.gap{border-style:dashed;color:#5b7d9e}
.cell.head{background:transparent;border:0;color:var(--muted);font-size:11.5px;font-weight:700;letter-spacing:.02em;overflow-wrap:anywhere}
.cell.rowhead{background:transparent;border:0;color:var(--text);text-align:left;font-size:14px;padding-left:2px;overflow-wrap:anywhere}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:14px}
.card{background:linear-gradient(160deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:20px;padding:16px;position:relative;overflow:hidden}
.card .name{font-size:18px;font-weight:750;overflow-wrap:anywhere}
.big{font-size:42px;font-weight:850;line-height:1.1}.big small{font-size:14px;color:var(--muted)}
.badge{display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700;border:1px solid var(--line);margin-left:8px;vertical-align:middle}
.b-good{color:var(--blue)}.b-partial{color:#38bdf8}.b-weak{color:var(--yellow)}.b-desert{color:var(--red)}
.meter{height:8px;border-radius:99px;background:#0a1c30;margin:10px 0 4px;overflow:hidden}
.meter i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--blue2),var(--blue))}
.meter.load i{background:linear-gradient(90deg,#b45309,var(--amber),var(--red))}
.rows{color:var(--muted);font-size:13.5px;line-height:1.65;margin-top:8px}
.rows b{color:var(--text);float:right}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.chip{font-size:12px;padding:3px 10px;border-radius:999px;border:1px solid var(--line);color:var(--muted)}
.chip.miss{border-style:dashed;color:var(--yellow)}
.mats{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr));gap:12px}
.mat{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:13px 15px}
.mat .r{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}
.gaps{display:flex;flex-wrap:wrap;gap:8px}
.gappill{background:var(--panel);border:1px dashed #6b5a1e;border-radius:999px;padding:6px 13px;font-size:13px;color:var(--yellow)}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:18px}
form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:12px}
label{font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:5px}
input{background:#081626;border:1px solid var(--line);border-radius:12px;color:var(--text);padding:10px 12px;font-size:15px;width:100%}
.btn{background:var(--blue);color:#04182e;border:0;border-radius:999px;padding:11px 22px;font-weight:800;cursor:pointer;font-size:15px}
.btn.ghost{background:transparent;color:var(--blue);border:1px solid var(--blue2)}
#result{margin-top:14px;white-space:pre-wrap;line-height:1.55}
.muted{color:var(--muted)}footer{margin-top:30px;color:var(--muted);font-size:13px;line-height:1.6}
ul.rec{margin:8px 0;padding-left:20px;line-height:1.6}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand"><div class="pin" aria-hidden="true"></div>
    <div><h1><span class="n">ARA 1057</span> · <span data-i18n="title"></span></h1>
    <p class="sub" data-i18n="subtitle"></p>
    <span class="pill" data-i18n="badge"></span></div>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<section class="stats" id="stats"></section>

<h2 data-i18n="gridTitle"></h2>
<div class="map"><div class="mapgrid" id="mapgrid"><p class="muted" data-i18n="loading"></p></div>
<p class="muted" data-i18n="gridHint"></p></div>
<p><button class="btn ghost" id="reload" type="button" data-i18n="loadDemo"></button></p>

<h2 data-i18n="neighborhoods"></h2>
<div class="grid" id="grid"></div>

<h2 data-i18n="materialsTitle"></h2>
<div class="mats" id="mats"></div>

<h2 data-i18n="gapsTitle"></h2>
<div class="gaps" id="gaps"></div>

<h2 data-i18n="summary"></h2>
<div class="panel" id="summary"></div>

<h2 data-i18n="addTitle"></h2>
<div class="panel">
  <p class="muted" data-i18n="addHint"></p>
  <form id="form">
    <label><span data-i18n="fName"></span><input id="f-name" value="My drop-off point"></label>
    <label><span data-i18n="fNeighborhood"></span><input id="f-neighborhood" value="My neighborhood"></label>
    <label><span data-i18n="fPopulation"></span><input id="f-population" type="number" step="any" value="20000"></label>
    <label><span data-i18n="fMaterials"></span><input id="f-materials" value="paper, plastic, glass"></label>
    <label><span data-i18n="fCapacity"></span><input id="f-capacity" type="number" step="any" value="4000"></label>
    <label><span data-i18n="fCollected"></span><input id="f-collected" type="number" step="any" value="2600"></label>
    <label><span>&nbsp;</span><button class="btn" type="submit" data-i18n="analyze"></button></label>
  </form>
  <div id="result" aria-live="polite"></div>
</div>

<footer><p data-i18n="limits"></p><p data-i18n="footer"></p></footer>
</div>
<script id="i18n-data" type="application/json">${i18nJson}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var MATS = ${JSON.stringify(MATS)};
var lang = localStorage.getItem("ara1057-lang") || "en";
if (!I18N[lang]) lang = "en";
var demo = null;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
var REC = {"open-point-in-desert":"rec_desert","fill-material-gaps":"rec_gaps","relieve-overloaded-points":"rec_overloaded","promote-underused-points":"rec_underused","add-missing-material":"rec_missing","keep-atlas-updated":"rec_keep"};
function stat(v, k){ return '<div class="stat"><div class="v">' + v + '</div><div class="k">' + k + '</div></div>'; }
function render(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1057 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  if (!demo) return;
  var s = demo.summary;
  document.getElementById("stats").innerHTML =
    stat(s.overallCoveragePct + "%", t("coverage")) +
    stat(s.pointCount, t("pointCount")) +
    stat(s.neighborhoodCount, t("neighborhoodCount")) +
    stat(s.gapCount, t("gapCount")) +
    stat((s.utilizationPct === null ? "—" : s.utilizationPct + "%"), t("capacityUse"));
  var cols = "minmax(110px,1.4fr) repeat(" + MATS.length + ", minmax(52px,1fr))";
  var mg = document.getElementById("mapgrid");
  mg.style.gridTemplateColumns = cols;
  var html = '<div class="cell head"></div>' + MATS.map(function(m){ return '<div class="cell head">' + t("mat_" + m) + '</div>'; }).join("");
  demo.neighborhoods.forEach(function(b){
    html += '<div class="cell rowhead">' + esc(b.name) + '<br><span class="muted">' + b.coveragePct + '%</span></div>';
    MATS.forEach(function(m){
      var n = demo.matrix[b.name][m];
      html += n > 0 ? '<div class="cell on">' + n + '</div>' : '<div class="cell gap">·</div>';
    });
  });
  mg.innerHTML = html;
  document.getElementById("grid").innerHTML = demo.neighborhoods.map(function(b){
    var chips = b.coveredMaterials.map(function(m){ return '<span class="chip">' + t("mat_" + m) + '</span>'; }).join("") +
      b.missingMaterials.map(function(m){ return '<span class="chip miss">' + t("mat_" + m) + '</span>'; }).join("");
    return '<article class="card"><div class="name">' + esc(b.name) + '</div>' +
      '<div class="big">' + b.coveragePct + '%<small> ' + t("coverage") + '</small><span class="badge b-' + b.band + '">' + t("band_" + b.band) + '</span></div>' +
      '<div class="meter"><i style="width:' + b.coveragePct + '%"></i></div>' +
      '<div class="rows">' + t("pointCount") + ' <b>' + b.pointCount + '</b><br>' +
      (b.population ? t("population") + ' <b>' + b.population + '</b><br>' : "") +
      (b.pointsPer10k !== null ? t("per10k") + ' <b>' + b.pointsPer10k + '</b><br>' : "") +
      t("capacity") + ' <b>' + b.capacityKgMonth + ' ' + t("kgMonth") + '</b><br>' +
      t("collected") + ' <b>' + b.collectedKgMonth + ' ' + t("kgMonth") + '</b></div>' +
      (b.utilizationPct !== null ? '<div class="meter load"><i style="width:' + Math.min(100, b.utilizationPct) + '%"></i></div>' : "") +
      '<div class="chips">' + chips + '</div></article>';
  }).join("");
  document.getElementById("mats").innerHTML = demo.materials.map(function(m){
    return '<div class="mat"><div class="r"><b>' + t("mat_" + m.material) + '</b><span>' + m.neighborhoodCoveragePct + '%</span></div>' +
      '<div class="meter"><i style="width:' + m.neighborhoodCoveragePct + '%"></i></div>' +
      '<div class="rows">' + m.pointCount + ' ' + t("points") + ' · ' + m.neighborhoodsCovered + '/' + s.neighborhoodCount + ' ' + t("ofNeighborhoods") + '</div></div>';
  }).join("");
  document.getElementById("gaps").innerHTML = demo.gaps.length ? demo.gaps.map(function(g){
    return '<span class="gappill">' + esc(g.neighborhood) + ' · ' + t("mat_" + g.material) + '</span>';
  }).join("") : '<p class="muted">' + t("noGaps") + '</p>';
  document.getElementById("summary").innerHTML =
    '<div class="rows" style="font-size:15px">' + t("best") + ' <b>' + esc(s.bestNeighborhood) + '</b><br>' +
    t("worst") + ' <b>' + esc(s.worstNeighborhood) + '</b><br>' +
    t("mostMaterial") + ' <b>' + t("mat_" + s.mostCoveredMaterial) + '</b><br>' +
    t("leastMaterial") + ' <b>' + t("mat_" + s.leastCoveredMaterial) + '</b><br>' +
    t("overloaded") + ' <b>' + (s.overloadedPoints.join(", ") || t("none")) + '</b><br>' +
    t("underused") + ' <b>' + (s.underusedPoints.join(", ") || t("none")) + '</b></div>' +
    '<h3>' + t("recommendations") + '</h3><ul class="rec">' +
    s.recommendations.map(function(r){ return '<li>' + t(REC[r] || r) + '</li>'; }).join("") + '</ul>';
}
function loadDemo(){
  fetch("/api/demo").then(function(r){ return r.json(); }).then(function(d){ demo = d; render(); })
    .catch(function(){ document.getElementById("mapgrid").innerHTML = '<p class="muted">' + t("error") + '</p>'; });
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){ lang = b.getAttribute("data-lang"); localStorage.setItem("ara1057-lang", lang); render(); });
});
document.getElementById("reload").addEventListener("click", loadDemo);
document.getElementById("form").addEventListener("submit", function(ev){
  ev.preventDefault();
  var num = function(id){ return parseFloat(document.getElementById(id).value); };
  var body = {
    neighborhoods: [{ name: document.getElementById("f-neighborhood").value, population: num("f-population") }],
    points: [{ id: "X1", name: document.getElementById("f-name").value,
      neighborhood: document.getElementById("f-neighborhood").value,
      materials: document.getElementById("f-materials").value.split(",").map(function(x){ return x.trim(); }).filter(Boolean),
      capacityKgMonth: num("f-capacity"), collectedKgMonth: num("f-collected") }]
  };
  fetch("/api/atlas", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })
    .then(function(r){ return r.json().then(function(d){ if (!r.ok) throw new Error(d.error || "error"); return d; }); })
    .then(function(d){
      var b = d.neighborhoods[0], p = d.points[0];
      var lines = [t("result") + ": " + p.name + " (" + esc(b.name) + ")",
        t("resultCoverage") + ": " + b.coveragePct + "% (" + t("band_" + b.band) + ")",
        t("missing") + ": " + (b.missingMaterials.map(function(m){ return t("mat_" + m); }).join(", ") || t("noneMissing")),
        t("capacityUse") + ": " + (p.utilizationPct === null ? "—" : p.utilizationPct + "%") + " (" + t("load_" + p.load) + ")"];
      document.getElementById("result").textContent = lines.join("\\n");
    })
    .catch(function(){ document.getElementById("result").textContent = t("error"); });
});
render(); loadDemo();
</script>
</body>
</html>
`;
}
