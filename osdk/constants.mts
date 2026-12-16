export const REPO_FULL_NAME = "network-awai/app-itonami" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-itonami-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.itonamienginelifecycle" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppItonami" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Engine Lifecycle" as const;
export const ONTOLOGY_SUMMARY = "Ontology for simulating the full lifecycle of aircraft engines — design, procurement, assembly, testing, and digital-twin operations — with UNSPSC commodity codes and ISIC Rev.4 supplier classificatio" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiEngineLifecycleToRepositoryAnchor",
    "fromObject": "EngineDesign",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiEngineLifecycleToCanonicalParent",
    "fromObject": "EngineDesign",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 9 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-engine-lifecycle-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EngineDesign": "entityId",
  "ProcurementOrder": "entityId",
  "AssemblyRecord": "entityId",
  "TestResult": "entityId",
  "DigitalTwin": "entityId",
  "SupplierEntity": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "freeze-engine-design": {
    "objectType": "EngineDesign",
    "primaryKey": "entityId"
  },
  "qualify-supplier-entity": {
    "objectType": "SupplierEntity",
    "primaryKey": "entityId"
  },
  "verify-assembly-torque": {
    "objectType": "AssemblyRecord",
    "primaryKey": "entityId"
  },
  "record-test-outcome": {
    "objectType": "TestResult",
    "primaryKey": "entityId"
  },
  "sync-digital-twin-telemetry": {
    "objectType": "DigitalTwin",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
