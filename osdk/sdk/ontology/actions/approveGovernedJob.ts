import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernedJob {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadline: {
      displayName: 'Deadline';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    documentType: {
      displayName: 'DocumentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isCertified: {
      displayName: 'IsCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jobId: {
      displayName: 'JobId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    patronId: {
      displayName: 'PatronId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    patronName: {
      displayName: 'PatronName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    priority: {
      displayName: 'Priority';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    status: {
      displayName: 'Status';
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
   * Requires human sign-off to approve a high-risk or safety-critical scribing job before robot execution.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly documentType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jobId: ActionParam.PrimitiveType<'string'>;

    readonly patronId?: ActionParam.PrimitiveType<'string'> | null;

    readonly patronName: ActionParam.PrimitiveType<'string'>;

    readonly priority?: ActionParam.PrimitiveType<'integer'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Requires human sign-off to approve a high-risk or safety-critical scribing job before robot execution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernedJob.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernedJob.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Requires human sign-off to approve a high-risk or safety-critical scribing job before robot execution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deadline]
 * @param {ActionParam.PrimitiveType<"string">} documentType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isCertified]
 * @param {ActionParam.PrimitiveType<"string">} jobId
 * @param {ActionParam.PrimitiveType<"string">} [patronId]
 * @param {ActionParam.PrimitiveType<"string">} patronName
 * @param {ActionParam.PrimitiveType<"integer">} [priority]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernedJob extends ActionDefinition<approveGovernedJob.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernedJob';
    description: 'Requires human sign-off to approve a high-risk or safety-critical scribing job before robot execution.';
    displayName: 'Approve Governed Job';
    modifiedEntities: {
      ScribingJob: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernedJob.ParamsDefinition;
    rid: 'ri.action.approve-governed-job';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governed-job';

    signatures: approveGovernedJob.Signatures;
  };
  apiName: 'approveGovernedJob';
  type: 'action';
  unsanitizedApiName: 'approve-governed-job';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernedJob: approveGovernedJob = {
  apiName: 'approveGovernedJob',
  type: 'action',
  unsanitizedApiName: 'approve-governed-job',
  osdkMetadata: $osdkMetadata,
};
