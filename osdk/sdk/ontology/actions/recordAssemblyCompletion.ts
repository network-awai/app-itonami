import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordAssemblyCompletion {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assembledAt: {
      displayName: 'AssembledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    assemblyStation: {
      displayName: 'AssemblyStation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    componentCount: {
      displayName: 'ComponentCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    qualityScore: {
      displayName: 'QualityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    serialNumber: {
      displayName: 'SerialNumber';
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
   * Log the completion of an engine assembly, assigning a serial number and quality score.
   */
  export interface Params {
    readonly assembledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly assemblyStation: ActionParam.PrimitiveType<'string'>;

    readonly componentCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly qualityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly serialNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log the completion of an engine assembly, assigning a serial number and quality score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordAssemblyCompletion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordAssemblyCompletion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log the completion of an engine assembly, assigning a serial number and quality score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assembledAt]
 * @param {ActionParam.PrimitiveType<"string">} assemblyStation
 * @param {ActionParam.PrimitiveType<"integer">} componentCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [qualityScore]
 * @param {ActionParam.PrimitiveType<"string">} serialNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordAssemblyCompletion extends ActionDefinition<recordAssemblyCompletion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordAssemblyCompletion';
    description: 'Log the completion of an engine assembly, assigning a serial number and quality score.';
    displayName: 'Record Assembly Completion';
    modifiedEntities: {
      AssemblyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordAssemblyCompletion.ParamsDefinition;
    rid: 'ri.action.record-assembly-completion';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-assembly-completion';

    signatures: recordAssemblyCompletion.Signatures;
  };
  apiName: 'recordAssemblyCompletion';
  type: 'action';
  unsanitizedApiName: 'record-assembly-completion';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordAssemblyCompletion: recordAssemblyCompletion = {
  apiName: 'recordAssemblyCompletion',
  type: 'action',
  unsanitizedApiName: 'record-assembly-completion',
  osdkMetadata: $osdkMetadata,
};
