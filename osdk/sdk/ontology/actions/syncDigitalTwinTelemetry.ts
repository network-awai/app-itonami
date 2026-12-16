import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncDigitalTwinTelemetry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    healthIndex: {
      displayName: 'HealthIndex';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isMaintenanceDue: {
      displayName: 'IsMaintenanceDue';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSyncTimestamp: {
      displayName: 'LastSyncTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operationalHours: {
      displayName: 'OperationalHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    twinId: {
      displayName: 'TwinId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Updates operational hours, health index, and maintenance-due flag from the latest telemetry sync.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly healthIndex: ActionParam.PrimitiveType<'double'>;

    readonly isMaintenanceDue?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSyncTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly operationalHours: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly twinId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates operational hours, health index, and maintenance-due flag from the latest telemetry sync.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncDigitalTwinTelemetry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncDigitalTwinTelemetry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates operational hours, health index, and maintenance-due flag from the latest telemetry sync.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} healthIndex
 * @param {ActionParam.PrimitiveType<"boolean">} [isMaintenanceDue]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} operationalHours
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} twinId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncDigitalTwinTelemetry extends ActionDefinition<syncDigitalTwinTelemetry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncDigitalTwinTelemetry';
    description: 'Updates operational hours, health index, and maintenance-due flag from the latest telemetry sync.';
    displayName: 'Sync Digital Twin Telemetry';
    modifiedEntities: {
      DigitalTwin: {
        created: true;
        modified: false;
      };
    };
    parameters: syncDigitalTwinTelemetry.ParamsDefinition;
    rid: 'ri.action.sync-digital-twin-telemetry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-digital-twin-telemetry';

    signatures: syncDigitalTwinTelemetry.Signatures;
  };
  apiName: 'syncDigitalTwinTelemetry';
  type: 'action';
  unsanitizedApiName: 'sync-digital-twin-telemetry';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncDigitalTwinTelemetry: syncDigitalTwinTelemetry = {
  apiName: 'syncDigitalTwinTelemetry',
  type: 'action',
  unsanitizedApiName: 'sync-digital-twin-telemetry',
  osdkMetadata: $osdkMetadata,
};
