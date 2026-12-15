import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logPreparationStep {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionType: {
      displayName: 'ActionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: false;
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
    executedAt: {
      displayName: 'ExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    governorDecision: {
      displayName: 'GovernorDecision';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jobId: {
      displayName: 'JobId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordId: {
      displayName: 'RecordId';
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
    verificationHash: {
      displayName: 'VerificationHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Creates an immutable audit record documenting each step of the document preparation pipeline.
   */
  export interface Params {
    readonly actionType: ActionParam.PrimitiveType<'string'>;

    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorDecision: ActionParam.PrimitiveType<'string'>;

    readonly jobId?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationHash?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an immutable audit record documenting each step of the document preparation pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logPreparationStep.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logPreparationStep.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates an immutable audit record documenting each step of the document preparation pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionType
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [executedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorDecision
 * @param {ActionParam.PrimitiveType<"string">} [jobId]
 * @param {ActionParam.PrimitiveType<"string">} recordId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationHash]
 */
export interface logPreparationStep extends ActionDefinition<logPreparationStep.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logPreparationStep';
    description: 'Creates an immutable audit record documenting each step of the document preparation pipeline.';
    displayName: 'Log Preparation Step';
    modifiedEntities: {
      PreparationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logPreparationStep.ParamsDefinition;
    rid: 'ri.action.log-preparation-step';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-preparation-step';

    signatures: logPreparationStep.Signatures;
  };
  apiName: 'logPreparationStep';
  type: 'action';
  unsanitizedApiName: 'log-preparation-step';
  osdkMetadata: typeof $osdkMetadata;
}

export const logPreparationStep: logPreparationStep = {
  apiName: 'logPreparationStep',
  type: 'action',
  unsanitizedApiName: 'log-preparation-step',
  osdkMetadata: $osdkMetadata,
};
