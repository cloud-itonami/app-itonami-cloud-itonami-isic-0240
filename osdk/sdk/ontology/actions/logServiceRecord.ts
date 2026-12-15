import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logServiceRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceFlagged: {
      displayName: 'ComplianceFlagged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordCode: {
      displayName: 'RecordCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordTimestamp: {
      displayName: 'RecordTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    volumeProcessed: {
      displayName: 'VolumeProcessed';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    workHoursLogged: {
      displayName: 'WorkHoursLogged';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Append a new service delivery record to the ledger for a completed field operation.
   */
  export interface Params {
    readonly complianceFlagged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordCode: ActionParam.PrimitiveType<'string'>;

    readonly recordTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly volumeProcessed?: ActionParam.PrimitiveType<'double'> | null;

    readonly workHoursLogged: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Append a new service delivery record to the ledger for a completed field operation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logServiceRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logServiceRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Append a new service delivery record to the ledger for a completed field operation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [complianceFlagged]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"string">} recordCode
 * @param {ActionParam.PrimitiveType<"timestamp">} recordTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [volumeProcessed]
 * @param {ActionParam.PrimitiveType<"double">} workHoursLogged
 */
export interface logServiceRecord extends ActionDefinition<logServiceRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logServiceRecord';
    description: 'Append a new service delivery record to the ledger for a completed field operation.';
    displayName: 'Log Service Record';
    modifiedEntities: {
      ServiceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logServiceRecord.ParamsDefinition;
    rid: 'ri.action.log-service-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-service-record';

    signatures: logServiceRecord.Signatures;
  };
  apiName: 'logServiceRecord';
  type: 'action';
  unsanitizedApiName: 'log-service-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const logServiceRecord: logServiceRecord = {
  apiName: 'logServiceRecord',
  type: 'action',
  unsanitizedApiName: 'log-service-record',
  osdkMetadata: $osdkMetadata,
};
