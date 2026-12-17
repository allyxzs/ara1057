# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1057 Recycling Atlas (Atlas de Reciclagem), family
  10xx Mundo Físico & Ambiente.
- Neighborhood × material coverage grid over 8 materials (paper,
  plastic, glass, metal, electronics, batteries, cooking oil,
  organic): coverage and missing materials per neighborhood, material
  gaps, capacity/collected/utilization, overloaded and underused
  points, recycling-desert detection and recommendations.
- CLI: `demo`, `atlas <points.json>`, `find <material> [neighborhood]`,
  `grafico`, `serve`, `--version`, with `--lang en|pt|es` reports.
- Local API on 127.0.0.1:10570 (`/api/health`, `/api/demo`,
  `POST /api/atlas`) and a trilingual neighborhood-map page (EN
  default, PT, ES) with a saved language preference.
- Deterministic demo (fictional city, 6 neighborhoods, 10 points,
  2026-12-17) and chart.
