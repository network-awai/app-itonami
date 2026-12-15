import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerEngineDesign {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bypassRatio: {
      displayName: 'BypassRatio';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    designAuthority: {
      displayName: 'DesignAuthority';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    designRevision: {
      displayName: 'DesignRevision';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    engineModelCode: {
      displayName: 'EngineModelCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    thrustRatingKn: {
      displayName: 'ThrustRatingKn';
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
   * Create a new engine design record with initial specifications and design authority assignment.
   */
  export interface Params {
    readonly bypassRatio: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly designAuthority?: ActionParam.PrimitiveType<'string'> | null;

    readonly designRevision?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engineModelCode: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly thrustRatingKn: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new engine design record with initial specifications and design authority assignment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerEngineDesign.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerEngineDesign.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new engine design record with initial specifications and design authority assignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} bypassRatio
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [designAuthority]
 * @param {ActionParam.PrimitiveType<"integer">} [designRevision]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} engineModelCode
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"double">} thrustRatingKn
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerEngineDesign extends ActionDefinition<registerEngineDesign.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerEngineDesign';
    description: 'Create a new engine design record with initial specifications and design authority assignment.';
    displayName: 'Register Engine Design';
    modifiedEntities: {
      EngineDesign: {
        created: true;
        modified: false;
      };
    };
    parameters: registerEngineDesign.ParamsDefinition;
    rid: 'ri.action.register-engine-design';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-engine-design';

    signatures: registerEngineDesign.Signatures;
  };
  apiName: 'registerEngineDesign';
  type: 'action';
  unsanitizedApiName: 'register-engine-design';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerEngineDesign: registerEngineDesign = {
  apiName: 'registerEngineDesign',
  type: 'action',
  unsanitizedApiName: 'register-engine-design',
  osdkMetadata: $osdkMetadata,
};
