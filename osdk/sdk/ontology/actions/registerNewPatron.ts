import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerNewPatron {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contactEmail: {
      displayName: 'ContactEmail';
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
    displayName: {
      displayName: 'DisplayName';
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
    patronId: {
      displayName: 'PatronId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    preferredTurnaround: {
      displayName: 'PreferredTurnaround';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalJobsCompleted: {
      displayName: 'TotalJobsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Registers a new individual or entity as a patron for scribing and document preparation services.
   */
  export interface Params {
    readonly contactEmail: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly patronId: ActionParam.PrimitiveType<'string'>;

    readonly preferredTurnaround?: ActionParam.PrimitiveType<'string'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalJobsCompleted?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new individual or entity as a patron for scribing and document preparation services.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerNewPatron.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerNewPatron.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new individual or entity as a patron for scribing and document preparation services.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contactEmail
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} patronId
 * @param {ActionParam.PrimitiveType<"string">} [preferredTurnaround]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"integer">} [totalJobsCompleted]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerNewPatron extends ActionDefinition<registerNewPatron.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerNewPatron';
    description: 'Registers a new individual or entity as a patron for scribing and document preparation services.';
    displayName: 'Register New Patron';
    modifiedEntities: {
      PatronProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: registerNewPatron.ParamsDefinition;
    rid: 'ri.action.register-new-patron';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-new-patron';

    signatures: registerNewPatron.Signatures;
  };
  apiName: 'registerNewPatron';
  type: 'action';
  unsanitizedApiName: 'register-new-patron';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerNewPatron: registerNewPatron = {
  apiName: 'registerNewPatron',
  type: 'action',
  unsanitizedApiName: 'register-new-patron',
  osdkMetadata: $osdkMetadata,
};
