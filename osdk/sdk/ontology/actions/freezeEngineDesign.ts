import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace freezeEngineDesign {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bypassRatio: {
      displayName: 'BypassRatio';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    designCode: {
      displayName: 'DesignCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    designPhase: {
      displayName: 'DesignPhase';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isDesignFrozen: {
      displayName: 'IsDesignFrozen';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRevisionTimestamp: {
      displayName: 'LastRevisionTimestamp';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    thrustClassKnf: {
      displayName: 'ThrustClassKnf';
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
   * Sets isDesignFrozen to true, locking the design baseline for downstream procurement.
   */
  export interface Params {
    readonly bypassRatio: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly designCode: ActionParam.PrimitiveType<'string'>;

    readonly designPhase?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDesignFrozen?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRevisionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly thrustClassKnf: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isDesignFrozen to true, locking the design baseline for downstream procurement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: freezeEngineDesign.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<freezeEngineDesign.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isDesignFrozen to true, locking the design baseline for downstream procurement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} bypassRatio
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} designCode
 * @param {ActionParam.PrimitiveType<"string">} [designPhase]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDesignFrozen]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRevisionTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} thrustClassKnf
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface freezeEngineDesign extends ActionDefinition<freezeEngineDesign.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'freezeEngineDesign';
    description: 'Sets isDesignFrozen to true, locking the design baseline for downstream procurement.';
    displayName: 'Freeze Engine Design';
    modifiedEntities: {
      EngineDesign: {
        created: true;
        modified: false;
      };
    };
    parameters: freezeEngineDesign.ParamsDefinition;
    rid: 'ri.action.freeze-engine-design';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'freeze-engine-design';

    signatures: freezeEngineDesign.Signatures;
  };
  apiName: 'freezeEngineDesign';
  type: 'action';
  unsanitizedApiName: 'freeze-engine-design';
  osdkMetadata: typeof $osdkMetadata;
}

export const freezeEngineDesign: freezeEngineDesign = {
  apiName: 'freezeEngineDesign',
  type: 'action',
  unsanitizedApiName: 'freeze-engine-design',
  osdkMetadata: $osdkMetadata,
};
