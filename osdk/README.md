<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-itonami — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-itonami-v1`
- **Display Name**: Itonami Engine Lifecycle
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiEngineLifecycleToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiEngineLifecycleToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 9 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `EngineDesign` (PK: `entityId`) — A simulated engine design record capturing engineering specifications, thrust class, and design-phase milestones.
- `ProcurementOrder` (PK: `entityId`) — A simulated procurement order linking engine components to suppliers classified by ISIC Rev.4 industry class.
- `AssemblyRecord` (PK: `entityId`) — A simulated assembly record tracking component installation, torque values, and build sequence for an engine unit.
- `TestResult` (PK: `entityId`) — A simulated test result capturing run-time metrics, pass/fail status, and certification posture for an engine.
- `DigitalTwin` (PK: `entityId`) — A simulated digital-twin instance representing an in-service engine, tracking operational hours, health index, and maintenance state.
- `SupplierEntity` (PK: `entityId`) — A simulated supplier record with ISIC Rev.4 industry classification and qualification status.
