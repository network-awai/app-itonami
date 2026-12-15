export const REPO_FULL_NAME = "network-awai/app-itonami" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-itonami-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.itonamienginelifecycle" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppItonami" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Engine Lifecycle" as const;
export const ONTOLOGY_SUMMARY = "Ontology for simulating the full lifecycle of aircraft engines — design, procurement, assembly, testing, and digital-twin operations — with UNSPSC commodity classification and ISIC Rev.4 supplier indu" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "SupplierOrganization": "entityId",
  "AssemblyRecord": "entityId",
  "TestResult": "entityId",
  "DigitalTwin": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-engine-design": {
    "objectType": "EngineDesign",
    "primaryKey": "entityId"
  },
  "issue-procurement-order": {
    "objectType": "ProcurementOrder",
    "primaryKey": "entityId"
  },
  "record-assembly-completion": {
    "objectType": "AssemblyRecord",
    "primaryKey": "entityId"
  },
  "log-test-result": {
    "objectType": "TestResult",
    "primaryKey": "entityId"
  },
  "activate-digital-twin": {
    "objectType": "DigitalTwin",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
