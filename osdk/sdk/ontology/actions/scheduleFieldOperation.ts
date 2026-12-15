import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleFieldOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedCrewId: {
      displayName: 'AssignedCrewId';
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
    operationCode: {
      displayName: 'OperationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationCompleted: {
      displayName: 'OperationCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operationType: {
      displayName: 'OperationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledEnd: {
      displayName: 'ScheduledEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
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
  };

  /**
   * Create and schedule a field operation based on survey results and advisor recommendations.
   */
  export interface Params {
    readonly assignedCrewId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationCode: ActionParam.PrimitiveType<'string'>;

    readonly operationCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operationType: ActionParam.PrimitiveType<'string'>;

    readonly scheduledEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scheduledStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create and schedule a field operation based on survey results and advisor recommendations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleFieldOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleFieldOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create and schedule a field operation based on survey results and advisor recommendations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assignedCrewId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operationCode
 * @param {ActionParam.PrimitiveType<"boolean">} [operationCompleted]
 * @param {ActionParam.PrimitiveType<"string">} operationType
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleFieldOperation extends ActionDefinition<scheduleFieldOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleFieldOperation';
    description: 'Create and schedule a field operation based on survey results and advisor recommendations.';
    displayName: 'Schedule Field Operation';
    modifiedEntities: {
      FieldOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleFieldOperation.ParamsDefinition;
    rid: 'ri.action.schedule-field-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-field-operation';

    signatures: scheduleFieldOperation.Signatures;
  };
  apiName: 'scheduleFieldOperation';
  type: 'action';
  unsanitizedApiName: 'schedule-field-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleFieldOperation: scheduleFieldOperation = {
  apiName: 'scheduleFieldOperation',
  type: 'action',
  unsanitizedApiName: 'schedule-field-operation',
  osdkMetadata: $osdkMetadata,
};
