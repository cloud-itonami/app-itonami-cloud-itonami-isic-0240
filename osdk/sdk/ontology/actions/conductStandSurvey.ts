import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductStandSurvey {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    basalAreaPerHectare: {
      displayName: 'BasalAreaPerHectare';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dominantSpecies: {
      displayName: 'DominantSpecies';
      multiplicity: false;
      nullable: true;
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
    fireRiskAssessment: {
      displayName: 'FireRiskAssessment';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    standId: {
      displayName: 'StandId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surveyCode: {
      displayName: 'SurveyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surveyTimestamp: {
      displayName: 'SurveyTimestamp';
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
   * Record a new stand or forest condition survey linked to a service order.
   */
  export interface Params {
    readonly basalAreaPerHectare?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dominantSpecies?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fireRiskAssessment?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly standId: ActionParam.PrimitiveType<'string'>;

    readonly surveyCode: ActionParam.PrimitiveType<'string'>;

    readonly surveyTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new stand or forest condition survey linked to a service order.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductStandSurvey.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductStandSurvey.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new stand or forest condition survey linked to a service order.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [basalAreaPerHectare]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dominantSpecies]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [fireRiskAssessment]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} standId
 * @param {ActionParam.PrimitiveType<"string">} surveyCode
 * @param {ActionParam.PrimitiveType<"timestamp">} surveyTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductStandSurvey extends ActionDefinition<conductStandSurvey.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductStandSurvey';
    description: 'Record a new stand or forest condition survey linked to a service order.';
    displayName: 'Conduct Stand Survey';
    modifiedEntities: {
      StandSurvey: {
        created: true;
        modified: false;
      };
    };
    parameters: conductStandSurvey.ParamsDefinition;
    rid: 'ri.action.conduct-stand-survey';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-stand-survey';

    signatures: conductStandSurvey.Signatures;
  };
  apiName: 'conductStandSurvey';
  type: 'action';
  unsanitizedApiName: 'conduct-stand-survey';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductStandSurvey: conductStandSurvey = {
  apiName: 'conductStandSurvey',
  type: 'action',
  unsanitizedApiName: 'conduct-stand-survey',
  osdkMetadata: $osdkMetadata,
};
