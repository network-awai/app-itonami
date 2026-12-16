import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyAssemblyTorque {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assemblyTimestamp: {
      displayName: 'AssemblyTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    buildSequence: {
      displayName: 'BuildSequence';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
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
    isTorqueVerified: {
      displayName: 'IsTorqueVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    serialNumber: {
      displayName: 'SerialNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    torqueNm: {
      displayName: 'TorqueNm';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Sets isTorqueVerified to true after confirming the applied torque matches engineering specifications.
   */
  export interface Params {
    readonly assemblyTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly buildSequence: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTorqueVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly serialNumber: ActionParam.PrimitiveType<'string'>;

    readonly torqueNm: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isTorqueVerified to true after confirming the applied torque matches engineering specifications.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyAssemblyTorque.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyAssemblyTorque.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isTorqueVerified to true after confirming the applied torque matches engineering specifications.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assemblyTimestamp]
 * @param {ActionParam.PrimitiveType<"integer">} buildSequence
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isTorqueVerified]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} serialNumber
 * @param {ActionParam.PrimitiveType<"double">} torqueNm
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyAssemblyTorque extends ActionDefinition<verifyAssemblyTorque.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyAssemblyTorque';
    description: 'Sets isTorqueVerified to true after confirming the applied torque matches engineering specifications.';
    displayName: 'Verify Assembly Torque';
    modifiedEntities: {
      AssemblyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyAssemblyTorque.ParamsDefinition;
    rid: 'ri.action.verify-assembly-torque';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-assembly-torque';

    signatures: verifyAssemblyTorque.Signatures;
  };
  apiName: 'verifyAssemblyTorque';
  type: 'action';
  unsanitizedApiName: 'verify-assembly-torque';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyAssemblyTorque: verifyAssemblyTorque = {
  apiName: 'verifyAssemblyTorque',
  type: 'action',
  unsanitizedApiName: 'verify-assembly-torque',
  osdkMetadata: $osdkMetadata,
};
