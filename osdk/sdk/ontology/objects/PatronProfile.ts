import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ScribingJob } from './ScribingJob.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PatronProfile {
  export type PropertyKeys =
    | 'contactEmail'
    | 'createdAt'
    | 'displayName'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'patronId'
    | 'preferredTurnaround'
    | 'registrationDate'
    | 'totalJobsCompleted'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly patronJobs: ScribingJob.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ContactEmail'
     */
    readonly contactEmail: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisplayName'
     */
    readonly displayName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PatronId'
     */
    readonly patronId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PreferredTurnaround'
     */
    readonly preferredTurnaround: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationDate'
     */
    readonly registrationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalJobsCompleted'
     */
    readonly totalJobsCompleted: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PatronProfile, PatronProfile.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PatronProfile.Props = keyof PatronProfile.Props,
  > = $Osdk.Instance<PatronProfile, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PatronProfile.Props = keyof PatronProfile.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PatronProfile extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PatronProfile';
  primaryKeyApiName: 'patronId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PatronProfile.ObjectSet;
    props: PatronProfile.Props;
    linksType: PatronProfile.Links;
    strictProps: PatronProfile.StrictProps;
    requiredProps: 'patronId';
    apiName: 'PatronProfile';
    description: 'A registered profile for individuals or entities who request scribing and document preparation services.';
    displayName: 'Patron Profile';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      patronJobs: $ObjectMetadata.Link<ScribingJob, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'patronId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ContactEmail'
       */
      contactEmail: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisplayName'
       */
      displayName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PatronId'
       */
      patronId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PreferredTurnaround'
       */
      preferredTurnaround: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationDate'
       */
      registrationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalJobsCompleted'
       */
      totalJobsCompleted: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PatronProfile';
    status: 'ACTIVE';
    titleProperty: 'patronId';
    type: 'object';
    visibility: undefined;
  };
}

export const PatronProfile = {
  type: 'object',
  apiName: 'PatronProfile',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'patronId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PatronProfile',
  },
} satisfies PatronProfile & { internalDoNotUseMetadata: { rid: string } } as PatronProfile;
