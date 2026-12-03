# Graph Report - SICOES  (2026-12-03)

## Corpus Check
- 11 files · ~13,113 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 1, .css 1, .bat 1)

## Summary
- 102 nodes · 186 edges · 7 communities
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `57f34bdb`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- iniciar_app.py
- dataService.js
- DESIGN.md
- mapModule.js
- table.js
- CLONE.md

## God Nodes (most connected - your core abstractions)
1. `applyFilters()` - 12 edges
2. `renderTable()` - 10 edges
3. `normalizeText()` - 9 edges
4. `fetchAndRender()` - 8 edges
5. `Components` - 7 edges
6. `bindUIEvents()` - 6 edges
7. `main()` - 6 edges
8. `enrichRecords()` - 6 edges
9. `loadPeriodData()` - 6 edges
10. `buildLayer()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `applyFilters()` --calls--> `setTableData()`  [EXTRACTED]
  js/app.js → js/table.js
- `bindUIEvents()` --indirect_call--> `exportFilteredCsv()`  [INFERRED]
  js/app.js → js/table.js
- `fetchAndRender()` --calls--> `loadPeriodData()`  [EXTRACTED]
  js/app.js → js/dataService.js
- `applySearchAndSort()` --calls--> `normalizeText()`  [EXTRACTED]
  js/table.js → js/classifier.js
- `applyFilters()` --calls--> `updateModalityChart()`  [EXTRACTED]
  js/app.js → js/charts.js

## Import Cycles
- None detected.

## Communities (7 total, 0 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.17
Nodes (21): applyFilters(), bindUIEvents(), fetchAndRender(), populateDynamicSelects(), populatePeriodOptions(), showError(), showLoading(), state (+13 more)

### Community 1 - "iniciar_app.py"
Cohesion: 0.15
Nodes (7): find_free_port(), main(), QuietHandler, Enlaces de referencia (Sociedatos / Mauricio Foronda), Monitor de Convocatorias Públicas de Bolivia (SICOES), Origen de los Datos y Agradecimientos, Resumen del Proyecto

### Community 2 - "dataService.js"
Cohesion: 0.23
Nodes (13): RFC-4180, classifyJurisdiction(), classifyStatus(), enrichRecords(), parseCsvAsync(), parseCsvLine(), parseIndiceCsv(), yieldToMain() (+5 more)

### Community 3 - "DESIGN.md"
Cohesion: 0.14
Nodes (13): 1. KPI Cards & Trend Badges, 2. Tabular Data Grids (SECOP / Procurement Records), 3. Buttons & Trigger Controls, 4. Input Fields & Data Selectors, 5. Chips & Procurement Modality Badges, 6. Filter Ribbons & Parameter Bars, Brand & Style, Colors (+5 more)

### Community 4 - "mapModule.js"
Cohesion: 0.35
Nodes (12): normalizeText(), buildLayer(), DEFAULT_STYLE, getFeatureKey(), HOVER_STYLE, initBoliviaMap(), munFeaturesIndex, SELECTED_STYLE (+4 more)

### Community 5 - "table.js"
Cohesion: 0.35
Nodes (11): applySearchAndSort(), currentRecords, displayRecords, escapeHtml(), formatMoney(), getModalityBadge(), getStatusBadge(), initTableControls() (+3 more)

### Community 6 - "CLONE.md"
Cohesion: 0.33
Nodes (5): PASO 1: Averigua con qué cuenta estás en el otro equipo, PASO 2: Si estás con la cuenta incorrecta, cámbiala, PASO 3: Ahora sí, clona, PASO 4: Cómo trabajar de ahora en adelante entre los 2 equipos, Si en el otro equipo te da 403 al clonar

## Knowledge Gaps
- **1 isolated node(s):** `RFC-4180`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 35 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `normalizeText()` connect `mapModule.js` to `dataService.js`, `table.js`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **What connects `RFC-4180` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DESIGN.md` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `loadPeriodData()` connect `dataService.js` to `app.js`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._