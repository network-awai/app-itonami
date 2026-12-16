import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEngineDesign = defineObject({
  apiName: "EngineDesign",
  displayName: "Engine Design",
  pluralDisplayName: "Engine Designs",
  description: "A simulated engine design record capturing engineering specifications, thrust class, and design-phase milestones.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    designCode: str(),
    thrustClassKnf: dbl(),
    bypassRatio: dbl(),
    designPhase: str(),
    isDesignFrozen: bool(),
    lastRevisionTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementOrder = defineObject({
  apiName: "ProcurementOrder",
  displayName: "Procurement Order",
  pluralDisplayName: "Procurement Orders",
  description: "A simulated procurement order linking engine components to suppliers classified by ISIC Rev.4 industry class.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    unspscCode: str(),
    isicClassCode: str(),
    quantity: int(),
    unitCostUsd: dbl(),
    orderTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssemblyRecord = defineObject({
  apiName: "AssemblyRecord",
  displayName: "Assembly Record",
  pluralDisplayName: "Assembly Records",
  description: "A simulated assembly record tracking component installation, torque values, and build sequence for an engine unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serialNumber: str(),
    buildSequence: int(),
    torqueNm: dbl(),
    isTorqueVerified: bool(),
    assemblyTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTestResult = defineObject({
  apiName: "TestResult",
  displayName: "Test Result",
  pluralDisplayName: "Test Results",
  description: "A simulated test result capturing run-time metrics, pass/fail status, and certification posture for an engine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testType: str(),
    egtsDegreesCelsius: dbl(),
    n1Percent: dbl(),
    isTestPassed: bool(),
    testTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDigitalTwin = defineObject({
  apiName: "DigitalTwin",
  displayName: "Digital Twin",
  pluralDisplayName: "Digital Twins",
  description: "A simulated digital-twin instance representing an in-service engine, tracking operational hours, health index, and maintenance state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    twinId: str(),
    operationalHours: dbl(),
    healthIndex: dbl(),
    isMaintenanceDue: bool(),
    lastSyncTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplierEntity = defineObject({
  apiName: "SupplierEntity",
  displayName: "Supplier Entity",
  pluralDisplayName: "Supplier Entitys",
  description: "A simulated supplier record with ISIC Rev.4 industry classification and qualification status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierName: str(),
    isicClassCode: str(),
    isQualified: bool(),
    qualificationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDesignHasProcurementOrders = defineLink({
  apiName: "designHasProcurementOrders",
  one: {
    object: objEngineDesign,
    metadata: {
      apiName: "procurementOrders",
      displayName: "procurementOrders",
      pluralDisplayName: "procurementOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementOrder,
    metadata: {
      apiName: "design",
      displayName: "design",
      pluralDisplayName: "design",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcurementOrderHasSupplier = defineLink({
  apiName: "procurementOrderHasSupplier",
  one: {
    object: objProcurementOrder,
    metadata: {
      apiName: "supplier",
      displayName: "supplier",
      pluralDisplayName: "supplier",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplierEntity,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngineDesignHasAssemblyRecords = defineLink({
  apiName: "engineDesignHasAssemblyRecords",
  one: {
    object: objEngineDesign,
    metadata: {
      apiName: "assemblyRecords",
      displayName: "assemblyRecords",
      pluralDisplayName: "assemblyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssemblyRecord,
    metadata: {
      apiName: "design",
      displayName: "design",
      pluralDisplayName: "design",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssemblyRecordHasTestResults = defineLink({
  apiName: "assemblyRecordHasTestResults",
  one: {
    object: objAssemblyRecord,
    metadata: {
      apiName: "testResults",
      displayName: "testResults",
      pluralDisplayName: "testResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTestResult,
    metadata: {
      apiName: "assemblyRecord",
      displayName: "assemblyRecord",
      pluralDisplayName: "assemblyRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTestResultFeedsDigitalTwin = defineLink({
  apiName: "testResultFeedsDigitalTwin",
  one: {
    object: objTestResult,
    metadata: {
      apiName: "digitalTwin",
      displayName: "digitalTwin",
      pluralDisplayName: "digitalTwin",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDigitalTwin,
    metadata: {
      apiName: "testResults",
      displayName: "testResults",
      pluralDisplayName: "testResults",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiEngineLifecycleToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiEngineLifecycleGovernedRecords",
      displayName: "itonamiEngineLifecycleGovernedRecords",
      pluralDisplayName: "itonamiEngineLifecycleGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEngineDesign,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiEngineLifecycleToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiEngineLifecycleDomainItems",
      displayName: "itonamiEngineLifecycleDomainItems",
      pluralDisplayName: "itonamiEngineLifecycleDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEngineDesign,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionFreezeEngineDesign = defineCreateObjectAction({
  objectType: objEngineDesign,
  apiName: "freeze-engine-design",
  displayName: "Freeze Engine Design",
  description: "Sets isDesignFrozen to true, locking the design baseline for downstream procurement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    designCode: reqStr(),
    thrustClassKnf: reqDbl(),
    bypassRatio: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionQualifySupplierEntity = defineCreateObjectAction({
  objectType: objSupplierEntity,
  apiName: "qualify-supplier-entity",
  displayName: "Qualify Supplier Entity",
  description: "Marks a supplier as qualified by setting isQualified to true and recording the qualification timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplierName: reqStr(),
    isicClassCode: reqStr(),
    isQualified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyAssemblyTorque = defineCreateObjectAction({
  objectType: objAssemblyRecord,
  apiName: "verify-assembly-torque",
  displayName: "Verify Assembly Torque",
  description: "Sets isTorqueVerified to true after confirming the applied torque matches engineering specifications.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serialNumber: reqStr(),
    buildSequence: reqInt(),
    torqueNm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordTestOutcome = defineCreateObjectAction({
  objectType: objTestResult,
  apiName: "record-test-outcome",
  displayName: "Record Test Outcome",
  description: "Updates the test result with pass/fail status, peak EGT, and N1 metrics from a simulated test run.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testType: reqStr(),
    egtsDegreesCelsius: reqDbl(),
    n1Percent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncDigitalTwinTelemetry = defineCreateObjectAction({
  objectType: objDigitalTwin,
  apiName: "sync-digital-twin-telemetry",
  displayName: "Sync Digital Twin Telemetry",
  description: "Updates operational hours, health index, and maintenance-due flag from the latest telemetry sync.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    twinId: reqStr(),
    operationalHours: reqDbl(),
    healthIndex: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
