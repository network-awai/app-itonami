import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-itonami under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEngineDesign = defineObject({
  apiName: "EngineDesign",
  displayName: "Engine Design Record",
  pluralDisplayName: "Engine Design Records",
  description: "A design-phase record for an aircraft engine model, capturing engineering specifications and design authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    engineModelCode: str(),
    thrustRatingKn: dbl(),
    bypassRatio: dbl(),
    designRevision: int(),
    designAuthority: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementOrder = defineObject({
  apiName: "ProcurementOrder",
  displayName: "Procurement Order",
  pluralDisplayName: "Procurement Orders",
  description: "A simulated procurement order for engine components, classified by UNSPSC commodity code and linked to a supplier.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unspcCommodityCode: str(),
    orderQuantity: int(),
    unitCostUsd: dbl(),
    orderStatus: str(),
    procuredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplierOrganization = defineObject({
  apiName: "SupplierOrganization",
  displayName: "Supplier Organization",
  pluralDisplayName: "Supplier Organizations",
  description: "A supplier entity classified by ISIC Rev.4 industry class code.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierName: str(),
    isicClassCode: str(),
    certificationLevel: str(),
    countryCode: str(),
    activeSince: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssemblyRecord = defineObject({
  apiName: "AssemblyRecord",
  displayName: "Assembly Record",
  pluralDisplayName: "Assembly Records",
  description: "A record of engine assembly, tracking component installation and build sequence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serialNumber: str(),
    assemblyStation: str(),
    componentCount: int(),
    qualityScore: dbl(),
    assembledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTestResult = defineObject({
  apiName: "TestResult",
  displayName: "Test Result",
  pluralDisplayName: "Test Results",
  description: "A simulated test result for an assembled engine, covering performance and compliance checks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testType: str(),
    passFail: bool(),
    measuredThrustKn: dbl(),
    fuelFlowKgph: dbl(),
    testedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDigitalTwin = defineObject({
  apiName: "DigitalTwin",
  displayName: "Digital Twin",
  pluralDisplayName: "Digital Twins",
  description: "A digital-twin operational record for an in-service engine, tracking simulated flight hours and maintenance state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    aircraftRegistration: str(),
    flightHours: dbl(),
    cyclesSinceOverhaul: int(),
    operationalStatus: str(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDesignsProcurementOrders = defineLink({
  apiName: "designsProcurementOrders",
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

export const linkProcurementOrdersFromSupplier = defineLink({
  apiName: "procurementOrdersFromSupplier",
  one: {
    object: objSupplierOrganization,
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
      apiName: "supplier",
      displayName: "supplier",
      pluralDisplayName: "supplier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssemblyRecordsForDesign = defineLink({
  apiName: "assemblyRecordsForDesign",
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

export const linkTestResultsForAssembly = defineLink({
  apiName: "testResultsForAssembly",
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
      apiName: "assembly",
      displayName: "assembly",
      pluralDisplayName: "assembly",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDigitalTwinsForAssembly = defineLink({
  apiName: "digitalTwinsForAssembly",
  one: {
    object: objAssemblyRecord,
    metadata: {
      apiName: "digitalTwins",
      displayName: "digitalTwins",
      pluralDisplayName: "digitalTwins",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDigitalTwin,
    metadata: {
      apiName: "assembly",
      displayName: "assembly",
      pluralDisplayName: "assembly",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterEngineDesign = defineCreateObjectAction({
  objectType: objEngineDesign,
  apiName: "register-engine-design",
  displayName: "Register Engine Design",
  description: "Create a new engine design record with initial specifications and design authority assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    engineModelCode: reqStr(),
    thrustRatingKn: reqDbl(),
    bypassRatio: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueProcurementOrder = defineCreateObjectAction({
  objectType: objProcurementOrder,
  apiName: "issue-procurement-order",
  displayName: "Issue Procurement Order",
  description: "Create a procurement order linked to a design, specifying UNSPSC commodity code and supplier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unspcCommodityCode: reqStr(),
    orderQuantity: reqInt(),
    unitCostUsd: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAssemblyCompletion = defineCreateObjectAction({
  objectType: objAssemblyRecord,
  apiName: "record-assembly-completion",
  displayName: "Record Assembly Completion",
  description: "Log the completion of an engine assembly, assigning a serial number and quality score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serialNumber: reqStr(),
    assemblyStation: reqStr(),
    componentCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogTestResult = defineCreateObjectAction({
  objectType: objTestResult,
  apiName: "log-test-result",
  displayName: "Log Test Result",
  description: "Record a simulated test outcome for an assembled engine, including pass/fail and performance metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testType: reqStr(),
    passFail: reqBool(),
    measuredThrustKn: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateDigitalTwin = defineCreateObjectAction({
  objectType: objDigitalTwin,
  apiName: "activate-digital-twin",
  displayName: "Activate Digital Twin",
  description: "Create or activate a digital-twin operational record for an engine entering simulated service.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    aircraftRegistration: reqStr(),
    flightHours: reqDbl(),
    cyclesSinceOverhaul: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
