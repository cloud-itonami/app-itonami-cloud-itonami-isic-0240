import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace requestHumanApproval {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approverId: {
      displayName: 'ApproverId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    auditCode: {
      displayName: 'AuditCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditTimestamp: {
      displayName: 'AuditTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionOutcome: {
      displayName: 'DecisionOutcome';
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
    governorRuleId: {
      displayName: 'GovernorRuleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    humanApprovalRequired: {
      displayName: 'HumanApprovalRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Escalate a governance decision requiring human-in-the-loop approval before commit.
   */
  export interface Params {
    readonly approverId?: ActionParam.PrimitiveType<'string'> | null;

    readonly auditCode: ActionParam.PrimitiveType<'string'>;

    readonly auditTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorRuleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly humanApprovalRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Escalate a governance decision requiring human-in-the-loop approval before commit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: requestHumanApproval.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<requestHumanApproval.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Escalate a governance decision requiring human-in-the-loop approval before commit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [approverId]
 * @param {ActionParam.PrimitiveType<"string">} auditCode
 * @param {ActionParam.PrimitiveType<"timestamp">} auditTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorRuleId]
 * @param {ActionParam.PrimitiveType<"boolean">} [humanApprovalRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface requestHumanApproval extends ActionDefinition<requestHumanApproval.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'requestHumanApproval';
    description: 'Escalate a governance decision requiring human-in-the-loop approval before commit.';
    displayName: 'Request Human Approval';
    modifiedEntities: {
      ComplianceAuditEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: requestHumanApproval.ParamsDefinition;
    rid: 'ri.action.request-human-approval';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'request-human-approval';

    signatures: requestHumanApproval.Signatures;
  };
  apiName: 'requestHumanApproval';
  type: 'action';
  unsanitizedApiName: 'request-human-approval';
  osdkMetadata: typeof $osdkMetadata;
}

export const requestHumanApproval: requestHumanApproval = {
  apiName: 'requestHumanApproval',
  type: 'action',
  unsanitizedApiName: 'request-human-approval',
  osdkMetadata: $osdkMetadata,
};
