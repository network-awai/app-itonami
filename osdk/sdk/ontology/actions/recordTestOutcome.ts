import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordTestOutcome {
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
    egtsDegreesCelsius: {
      displayName: 'EgtsDegreesCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isTestPassed: {
      displayName: 'IsTestPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    n1Percent: {
      displayName: 'N1Percent';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    testTimestamp: {
      displayName: 'TestTimestamp';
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
   * Updates the test result with pass/fail status, peak EGT, and N1 metrics from a simulated test run.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly egtsDegreesCelsius: ActionParam.PrimitiveType<'double'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTestPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly n1Percent: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly testTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly testType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the test result with pass/fail status, peak EGT, and N1 metrics from a simulated test run.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordTestOutcome.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordTestOutcome.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the test result with pass/fail status, peak EGT, and N1 metrics from a simulated test run.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} egtsDegreesCelsius
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isTestPassed]
 * @param {ActionParam.PrimitiveType<"double">} n1Percent
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [testTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} testType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordTestOutcome extends ActionDefinition<recordTestOutcome.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordTestOutcome';
    description: 'Updates the test result with pass/fail status, peak EGT, and N1 metrics from a simulated test run.';
    displayName: 'Record Test Outcome';
    modifiedEntities: {
      TestResult: {
        created: true;
        modified: false;
      };
    };
    parameters: recordTestOutcome.ParamsDefinition;
    rid: 'ri.action.record-test-outcome';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-test-outcome';

    signatures: recordTestOutcome.Signatures;
  };
  apiName: 'recordTestOutcome';
  type: 'action';
  unsanitizedApiName: 'record-test-outcome';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordTestOutcome: recordTestOutcome = {
  apiName: 'recordTestOutcome',
  type: 'action',
  unsanitizedApiName: 'record-test-outcome',
  osdkMetadata: $osdkMetadata,
};
