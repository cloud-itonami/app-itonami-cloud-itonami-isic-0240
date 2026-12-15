import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FieldOperation } from './FieldOperation.js';
import type { ComplianceAuditEntry } from './ComplianceAuditEntry.js';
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

export namespace ServiceRecord {
  export type PropertyKeys =
    | 'complianceFlagged'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'notes'
    | 'recordCode'
    | 'recordTimestamp'
    | 'updatedAt'
    | 'validationDigest'
    | 'volumeProcessed'
    | 'workHoursLogged';

  export interface Links {
    readonly complianceAuditEntries: ComplianceAuditEntry.ObjectSet;
    readonly fieldOperation: $SingleLinkAccessor<FieldOperation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComplianceFlagged'
     */
    readonly complianceFlagged: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'Notes'
     */
    readonly notes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecordCode'
     */
    readonly recordCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecordTimestamp'
     */
    readonly recordTimestamp: $PropType['timestamp'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VolumeProcessed'
     */
    readonly volumeProcessed: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WorkHoursLogged'
     */
    readonly workHoursLogged: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ServiceRecord, ServiceRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ServiceRecord.Props = keyof ServiceRecord.Props,
  > = $Osdk.Instance<ServiceRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ServiceRecord.Props = keyof ServiceRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ServiceRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ServiceRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ServiceRecord.ObjectSet;
    props: ServiceRecord.Props;
    linksType: ServiceRecord.Links;
    strictProps: ServiceRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ServiceRecord';
    description: 'An append-only record of completed service delivery for a field operation.';
    displayName: 'Service Record';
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
      complianceAuditEntries: $ObjectMetadata.Link<ComplianceAuditEntry, true>;
      fieldOperation: $ObjectMetadata.Link<FieldOperation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComplianceFlagged'
       */
      complianceFlagged: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'Notes'
       */
      notes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordCode'
       */
      recordCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordTimestamp'
       */
      recordTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VolumeProcessed'
       */
      volumeProcessed: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WorkHoursLogged'
       */
      workHoursLogged: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.ServiceRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ServiceRecord = {
  type: 'object',
  apiName: 'ServiceRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ServiceRecord',
  },
} satisfies ServiceRecord & { internalDoNotUseMetadata: { rid: string } } as ServiceRecord;
