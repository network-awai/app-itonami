import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logTestResult {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    fuelFlowKgph: {
      displayName: 'FuelFlowKgph';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    measuredThrustKn: {
      displayName: 'MeasuredThrustKn';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    passFail: {
      displayName: 'PassFail';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    testedAt: {
      displayName: 'TestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    testType: {
      displayName: 'TestType';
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
   * Record a simulated test outcome for an assembled engine, including pass/fail and performance metrics.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fuelFlowKgph?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measuredThrustKn: ActionParam.PrimitiveType<'double'>;

    readonly passFail: ActionParam.PrimitiveType<'boolean'>;

    readonly testedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly testType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a simulated test outcome for an assembled engine, including pass/fail and performance metrics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logTestResult.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logTestResult.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a simulated test outcome for an assembled engine, including pass/fail and performance metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [fuelFlowKgph]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} measuredThrustKn
 * @param {ActionParam.PrimitiveType<"boolean">} passFail
 * @param {ActionParam.PrimitiveType<"timestamp">} [testedAt]
 * @param {ActionParam.PrimitiveType<"string">} testType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logTestResult extends ActionDefinition<logTestResult.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logTestResult';
    description: 'Record a simulated test outcome for an assembled engine, including pass/fail and performance metrics.';
    displayName: 'Log Test Result';
    modifiedEntities: {
      TestResult: {
        created: true;
        modified: false;
      };
    };
    parameters: logTestResult.ParamsDefinition;
    rid: 'ri.action.log-test-result';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-test-result';

    signatures: logTestResult.Signatures;
  };
  apiName: 'logTestResult';
  type: 'action';
  unsanitizedApiName: 'log-test-result';
  osdkMetadata: typeof $osdkMetadata;
}

export const logTestResult: logTestResult = {
  apiName: 'logTestResult',
  type: 'action',
  unsanitizedApiName: 'log-test-result',
  osdkMetadata: $osdkMetadata,
};
