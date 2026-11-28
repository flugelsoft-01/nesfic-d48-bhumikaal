# NESFIC-D-48 Proposal Content — BhumiKaal: Land Record Time Machine

## 1. Problem understanding & user workflow
Land records in Assam are living documents that evolve continuously through inheritance, registered sale, mutation, partition (Batwara), land-class reclassification, government acquisition, resurvey, and clerical correction. While current Records of Rights (RoR) are digitally accessible via Assam's Dharitree and Integrated Land Records Management System (ILRMS), these platforms primarily expose the present-day snapshot. When a Circle Officer, Lat Mandal, judicial magistrate, or citizen needs to verify how a specific Dag or Patta stood on a past date—such as verifying an old sale deed, adjudicating a boundary or succession dispute, checking encumbrance history for bank credit, or tracing Sarkari/ceiling land—the current workflow breaks down into slow, manual archival tracing.

Today, officials must physically or manually cross-reference scanned legacy Jamabandis, Chitha registers, scattered mutation orders, and paper/digitized cadastral map sheets across multiple decades. Because Dag numbers split (e.g., Dag 104 becoming 104/211 and 104/212), Patta numbers re-index, and land classes shift from Faringati to Basti over time, reconstructing a parcel's exact ownership, area in Bigha-Katha-Lessa, and spatial boundary on an arbitrary historical date can take days or weeks per case.

The core gaps addressed are: (1) absence of a unified bitemporal data model linking legacy Chitha/Jamabandi events with present digital records; (2) lack of an interactive spatial-temporal cadastral viewer showing how parcel geometry evolved; and (3) inability to perform automated "Then vs. Now" comparisons with full documentary provenance.

The intended outcome is a rapid, deterministic, and auditable "Land Record Time Machine" (BhumiKaal) that enables stakeholders to select any historical date and immediately view the reconstructed Dag, Patta, Pattadars, area, land class, and cadastral map—cutting manual tracing time from days to seconds while preserving institutional memory and clearly distinguishing indicative historical reconstructions from legally certified Dharitree records.

---

## 2. Proposed solution & key features
BhumiKaal is a web-based bitemporal land-record reconstruction and geospatial visualization platform tailored to Assam's revenue hierarchy (District, Revenue Circle, Mouza, Village, Dag, Patta, Pattadar). Instead of storing only the latest mutable state, BhumiKaal models land history as an immutable, append-only ledger of revenue events—Initial Settlement, Inheritance, Sale Mutation, Partition (Batwara), Reclassification, Resurvey Correction, and Government Acquisition.

Key modules and features include:
1. **Bitemporal Reconstruction Engine**: Deterministically replays or reverses historical events up to any user-selected `targetDate` (e.g., `1986-03-22`), reconstructing every active Dag's Patta number, Patta type (Khiraj Myadi, Eksona, Nisf-Khiraj, Sarkari), Pattadar shares, land class, revenue assessment, and exact Assam area (Bigha-Katha-Lessa, sq. meters, hectares).
2. **Interactive Time-Travel Cadastral Map**: Vector/GIS map viewer with a decade-spanning time scrubber, date picker, and milestone playback. Clicking any parcel updates the Chitha/Jamabandi inspector for that exact date, visually showing parcel splits and road acquisitions as they occurred.
3. **Then vs. Now Temporal Diff Engine**: Side-by-side comparison between any two historical dates, automatically flagging modified Pattadars, area changes, Patta renumbering, land-class conversions, and retired/split Dags.
4. **Dag Genealogy & Lineage Graph**: Traces any present-day Dag (e.g., `102/402`) backward through every parent Dag, partition, and mutation order to its original settlement, or forward to all descendant parcels.
5. **Provenance & Authoritative Safeguard**: Every reconstructed attribute links directly to its supporting Mutation Case No., Deed No., or Jamabandi volume. A persistent banner and watermarked export clearly state that historical views are indicative reconstructions and not legally authenticated Dharitree/ILRMS certified copies.

Versus the current manual approach of inspecting disconnected registers and static scans, BhumiKaal delivers sub-second temporal queries, mathematical area-conservation checks across partitions, and visual spatial-temporal traceability.

---

## 3. Describe User Journey, Wireframes, Prototype & Proof of Work
**Proposed User Journey:**
1. **Context Selection**: A Revenue Officer, Court Clerk, Bank Officer, or Citizen selects the District, Revenue Circle, Mouza, and Village (or searches directly by Dag, Patta, or Pattadar name).
2. **Time-Travel Selection**: Using the interactive Time Scrubber, exact Date Picker, or Historical Milestone chips (e.g., `1968 Settlement`, `1986 Batwara`, `2002 Resurvey`), the user selects the target historical date.
3. **Visual & Register Inspection**: The Cadastral Map re-renders the village's parcel boundaries as of that date. Clicking a Dag opens the Reconstructed Chitha & Jamabandi Inspector displaying Pattadars, share percentages, Bigha-Katha-Lessa area, land class, and the exact Mutation Order / Deed reference.
4. **Comparison & Lineage Tracing**: Switching to the *Then vs. Now Diff* tab highlights all changes between two dates (e.g., `1970-01-01` vs. `2026-11-28`), while the *Dag Lineage* tab displays the complete parent-to-child chain of title.
5. **Export**: The user exports a watermarked Historical Reconstruction Summary for case-file reference.

**Working Prototype & Proof of Work Evidence:**
We have built and verified a functional MVP prototype (**BhumiKaal**) in React, TypeScript, and Vite, accompanied by an illustrative multi-decade Assam village dataset (*Basistha Gaon, Beltola Mouza, Dispur Circle*, 1968–2026). All core reconstruction, Bigha-Katha-Lessa area conservation, temporal diff, and lineage graph behaviors are verified by 7 automated `vitest` unit tests (100% passing) and a clean TypeScript/Vite production build. Full screenshots of the live Cadastral Map, Chitha Inspector, Then-vs-Now Diff table, Dag Lineage view, and automated test logs are compiled in the attached **Proof of Work PDF**.

---

## 4. Technology & solution architecture
BhumiKaal uses a modular, open-standards web and geospatial architecture designed for seamless integration with Assam's existing digital land ecosystem (Dharitree, Bhunaksha, e-Panjeeyan, and Mission Basundhara):

- **Frontend & GIS Visualization**: React 18, TypeScript, Tailwind CSS, and SVG/GeoJSON vector rendering (extensible to Leaflet/MapLibre GL JS with PostGIS vector tiles for state-wide scale). Supports responsive desktop/tablet workflows for Circle Offices and citizen kiosks.
- **Bitemporal Core Engine**: Event-sourced TypeScript/Python domain engine implementing **bitemporal tracking** (`effectiveDate` = legal transaction date; `recordedDate` = Chitha/Dharitree entry date). Supports exact integer Lessa arithmetic (`1 Bigha = 5 Katha = 100 Lessa`) to enforce area conservation during Batwara splits and Ekotrikaran merges.
- **Backend & Spatial Database (Production Target)**: FastAPI / Node.js REST & GraphQL APIs backed by **PostgreSQL + PostGIS** with temporal tables (`valid_from`, `valid_to`) and an immutable append-only Event Ledger. Scanned legacy Jamabandis and Chithas are indexed in object storage (S3/MinIO) and linked via document URIs.
- **AI/ML & Digitization Assist (Optional Legacy Ingestion Layer)**: PaddleOCR / Tesseract with Assamese & English language models and rule-based Named Entity Recognition (NER) to parse legacy scanned Chitha/Jamabandi tables into structured JSON events, always routed through a **Human-in-the-Loop (Lat Mandal / Circle Officer)** verification queue before committing to the ledger.
- **APIs & Integrations**: Read-only adapter connectors for Dharitree (RoR/Mutation feeds), e-Panjeeyan (registered deed metadata), and Bhunaksha (cadastral shapefile/GeoJSON boundaries) using OAuth2/JWT and NIC-compliant API gateways.
- **Hosting**: Containerized (Docker) deployment compatible with NIC Cloud (MeghRaj), Assam State Data Centre (SDC), or sovereign cloud infrastructure.

---

## 5. Development methodology & intermediate steps
Our development follows an iterative, user-centered Agile methodology structured in five sequential stages, with Revenue Department domain validation at each gate:

1. **Discovery & Domain Modeling**: Conduct workflow shadowing with Circle Officers, Lat Mandals, and Registration staff in a pilot Revenue Circle. Catalog all Assam mutation types, Chitha column semantics (Columns 1–12), Jamabandi formats, and legacy map sheet conventions. *Output*: Canonical Bitemporal Schema & Event Taxonomy.
2. **UI/UX Wireframing & Prototype (Completed for MVP)**: Design the Time Scrubber, Cadastral Map, Chitha Inspector, Diff Table, and Lineage Graph. Build an interactive frontend prototype with an illustrative 1968–2026 village dataset and automated unit tests. *Output*: Working MVP & Proof of Work.
3. **Legacy Data Ingestion & Normalization Pipeline**: Build ETL connectors for digitized Dharitree/Bhunaksha exports and OCR-assisted extraction scripts for scanned Chithas/Jamabandis, paired with a human-review staging console to resolve missing dates or Dag renumbering anomalies. *Output*: Verified Historical Event Ledger for the pilot village(s).
4. **Full-Stack Integration & GIS Scaling**: Connect the React/MapLibre frontend to PostGIS temporal APIs, add role-based access control (RBAC), audit logging, and watermarked PDF export. *Output*: Pilot-ready Beta System.
5. **Testing, UAT & Refinement**: Execute functional, performance, and User Acceptance Testing (UAT) with revenue officials on real historical dispute/verification cases, refining edge-case handling (e.g., partial resurvey overlaps, unrecorded interim transfers). *Output*: Production-hardened Pilot Release.

---

## 6. Development timeline & milestones
An indicative **24-week (6-month)** development and pilot-readiness roadmap is structured into four phases:

- **Phase 1: Discovery & Ingestion Schema (Weeks 1–4)**
  - *Milestones*: Circle-level workflow study; schema sign-off for Chitha, Jamabandi, Mutation, and Cadastral geometries.
  - *Dependencies*: Access to sample anonymized/pilot schemas and digitized legacy formats from Revenue & Disaster Management Dept.
- **Phase 2: Core Bitemporal Engine & Spatial Backend (Weeks 5–10)**
  - *Milestones*: PostGIS temporal database, event-sourcing API, Bigha-Katha-Lessa conservation validator, and legacy ETL/OCR staging pipeline.
  - *Deliverable*: Backend API v1 + automated integration test suite.
- **Phase 3: Full-Stack UI, GIS & Provenance Integration (Weeks 11–16)**
  - *Milestones*: MapLibre/vector-tile cadastral time-travel UI, side-by-side Diff engine, Dag genealogy graph, RBAC, and watermarked PDF export.
  - *Deliverable*: Integrated Beta ready for internal QA and security audit.
- **Phase 4: Pilot Data Onboarding, UAT & Validation Readiness (Weeks 17–24)**
  - *Milestones*: Onboard 1–2 pilot Revenue Villages (Mouza/Circle) with multi-decade digitized records; conduct UAT with Circle Officers and Lat Mandals; fix edge cases and finalize deployment on SDC/NIC-compliant infrastructure.
  - *Validation Readiness*: Solution ready for formal departmental **Pilot Validation by Week 20–24**.

---

## 7. Data & information requirements
BhumiKaal does not assume unconfirmed live production access; development and pilot validation rely on clearly scoped datasets provided under departmental authorization:

1. **Present Digital Land Records (Baseline)**: Digitized Chitha and Jamabandi tables (CSV/JSON/SQL dump) and Bhunaksha cadastral parcel geometries (Shapefile/GeoJSON) for the selected pilot Revenue Circle/Village.
2. **Historical Mutation & Order Registers**: Chronological mutation logs (Sale, Inheritance, Partition/Batwara, Reclassification, Acquisition) with order dates, case numbers, parent/child Dag mappings, and Pattadar changes.
3. **Legacy Archival Records**: Scanned PDFs/TIFFs or digitized transcripts of older Jamabandis, Chithas, and historical 16"=1 Mile cadastral map sheets, including resurvey/settlement correspondence tables where Dag numbers changed.
4. **Processing & Annotation Needs**:
   - Date standardization (handling missing exact days by flagging month/year precision).
   - Dag parent-child linkage annotation when legacy splits lack machine-readable parent IDs.
   - Polygon georeferencing and topological snapping for historical map sheets.
5. **Key Assumptions**: Pilot Revenue Circle has at least 20–30 years of digitized or scannable historical records; historical reconstructions are explicitly marked as indicative where interim legacy orders are missing or unverified.

---

## 8. Team, manpower & expertise
Delivering a reliable, legally sensitive land-record platform requires multidisciplinary technical and Assam revenue domain expertise:

- **Project Lead & Solutions Architect (1 FTE, Phases 1–4)**: Designs bitemporal event-sourcing architecture, coordinates with Revenue & Disaster Management Dept., and oversees security/compliance.
- **GIS & Geospatial Engineer (1 FTE, Phases 1–4)**: Handles Bhunaksha/cadastral polygon topology, parcel split/merge geometry, PostGIS spatial indexing, and vector-tile rendering.
- **Full-Stack / Frontend Engineer (1–2 FTE, Phases 2–4)**: Builds the React/TypeScript Time Scrubber, Chitha Inspector, Diff UI, and accessible government-grade interfaces.
- **Data / ML & OCR Engineer (1 FTE, Phases 1–3)**: Develops ETL pipelines and Assamese/English OCR + NER assists for digitizing legacy Jamabandi/Chitha scans into human-verified events.
- **Assam Revenue Domain Specialist / Retired Circle Officer Advisor (0.5 FTE, Phases 1–4)**: Critical specialist role ensuring authentic Chitha/Jamabandi semantics, Batwara/Ekotrikaran rules, and UAT validation.
- **QA & Security Engineer (0.5–1 FTE, Phases 3–4)**: Executes temporal accuracy tests, load testing, and OWASP/auditability verification.

Indicative peak manpower is **5–6 specialists** across Phases 2–3, tapering to **3–4** during UAT and pilot handover.

---

## 9. Testing, validation & evidence
**Development Testing Strategy:**
- **Deterministic Unit & Property Tests**: Automated `vitest` suite verifying Bigha-Katha-Lessa arithmetic, exact area conservation across Batwara partitions, chronological event ordering, Diff accuracy, and lineage graph completeness.
- **Spatial Topology Checks**: Automated validation that split child polygons sum to parent parcel geometry without overlaps or gaps.
- **Historical Ground-Truth Backtesting**: Comparing BhumiKaal's reconstructed state on known historical dates against archived physical/scanned Jamabandis for 100% field-level parity.

**Proposed Performance & Quality Measures:**
- Temporal reconstruction query latency: **< 300 ms** for a village of 2,000+ Dags.
- Area conservation accuracy: **100%** (zero Lessa drift across partitions unless explicitly logged as a Resurvey Correction).
- Traceability completeness: **100%** of state transitions linked to an order/source citation or flagged as "Gap / Unverified Legacy Link".
- Case-tracing time reduction: Target **> 80% reduction** compared to manual register inspection during UAT.

**Current Evidence of Progress:**
Our functional MVP prototype (`BhumiKaal`) is operational locally with a 1968–2026 Assam village dataset, **7/7 passing unit tests** (`vitest`), and a clean TypeScript production build, documented with live screenshots in the Proof of Work PDF.

---

## 10. Security, privacy, safety & compliance
Land records carry high legal, financial, and privacy sensitivity. BhumiKaal enforces strict safeguards:

1. **Preservation of Authoritative Status**: Every screen, API response, and exported PDF displays a mandatory banner and watermark stating that BhumiKaal provides an *indicative historical reconstruction* and does **not** replace legally authenticated Dharitree/ILRMS certified copies.
2. **Read-Only & Non-Intrusive Integration**: BhumiKaal never mutates live Dharitree or e-Panjeeyan databases; it consumes read-only snapshots/feeds into an isolated append-only temporal ledger.
3. **Access Control & Privacy (DPDP Act 2023 Alignment)**: Role-Based Access Control (RBAC) separates public/citizen summary views (masking sensitive personal identifiers where required) from authenticated Circle Officer, Court, and Bank verification views.
4. **Immutable Auditability**: Every historical query, export, and human-in-the-loop legacy data correction is logged with user ID, timestamp, IP, and reason code in an immutable audit trail.
5. **Human-Review Gate**: Any OCR-extracted legacy record enters a mandatory verification queue; unverified records are clearly badged as *"Pending Officer Verification"* and never presented as confirmed history.
6. **Data Sovereignty & Security**: TLS 1.3 in transit, AES-256 at rest, OWASP Top-10 hardening, and deployment within Government-approved SDC/NIC MeghRaj infrastructure.

---

## 11. Innovation & differentiation
**Novel Element:** BhumiKaal introduces a **bitemporal spatial-event-sourcing paradigm** specifically engineered for Indian/Assamese cadastral systems—unifying tabular RoR history (Chitha/Jamabandi), Assam-specific Bigha-Katha-Lessa conservation math, and evolving parcel polygons into a single scrubbable timeline.

**Comparison with Existing Alternatives:**
- *Dharitree / ILRMS / Bhunaksha*: Authoritative for current records and recent digital mutations, but lack an interactive village-wide time-travel view, spatial polygon history across old Batwaras, and automated multi-decade "Then vs. Now" diffs.
- *Generic Document Management Systems (DMS)*: Store scanned PDFs of old Jamabandis, still forcing officers to read and mentally reconstruct ownership manually.
- *Generic GIS Tools (QGIS/ArcGIS)*: Handle spatial layers well but lack native Assam Chitha/Patta/Pattadar lineage semantics and bitemporal event replay.

**Differentiation & Dependencies:** BhumiKaal bridges the gap between static archival scans and modern GIS by turning historical orders into computable, queryable state transitions with full source provenance. Built primarily on open-source foundations (React, TypeScript, PostGIS, MapLibre, Python/FastAPI) with zero proprietary lock-in, allowing the Government of Assam to own, audit, and scale the IP across all Revenue Circles.

---

## 12. Resources, risks & pilot validation
**Indicative Resource & Cost Drivers:**
- Engineering & Assam Revenue Domain team (6 months, 4–6 FTEs).
- Legacy record digitization/cleaning effort (depends on volume of non-digitized Chitha/Jamabandi scans in the pilot Circle).
- Sovereign cloud / SDC staging compute & PostGIS storage (modest footprint for a Circle-level pilot).

**Key Risks & Mitigations:**
1. *Incomplete or Ambiguous Legacy Records*: Old registers may miss exact dates or parent Dag links. **Mitigation**: Explicit confidence badges, date-precision flags (Year/Month), and human-review workflows rather than silent assumptions.
2. *Historical Map Distortion*: Paper 16"=1 Mile sheets may not align cleanly with modern GPS/Bhunaksha surveys. **Mitigation**: Rubber-sheeting georeferencing with transparent "Resurvey Reconciliation" event markers.
3. *Legal Misinterpretation*: Users mistaking reconstructed views for certified RoRs. **Mitigation**: Persistent non-authoritative disclaimers and watermarked exports.

**Pilot Validation Plan:**
We propose a **6–8 week controlled pilot** in one selected Revenue Circle (with sufficient digitized historical data), benchmarking 30–50 real historical land matters (old sale deeds, partition disputes, court queries) to measure tracing speed, reconstruction accuracy against physical registers, and officer usability before state-wide ILRMS integration.
