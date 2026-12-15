import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0240 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objServiceOrder = defineObject({
  apiName: "ServiceOrder",
  displayName: "Service Order",
  pluralDisplayName: "Service Orders",
  description: "A contract forestry-support-service order received and tracked through the coordination pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    requestedServiceType: str(),
    requestedByPartyId: str(),
    intakeTimestamp: ts(),
    status: str(),
    priorityLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStandSurvey = defineObject({
  apiName: "StandSurvey",
  displayName: "Stand / Forest Condition Survey",
  pluralDisplayName: "Stand / Forest Condition Surveys",
  description: "A survey record capturing stand or forest condition data for a service order.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surveyCode: str(),
    standId: str(),
    surveyTimestamp: ts(),
    basalAreaPerHectare: dbl(),
    dominantSpecies: str(),
    fireRiskAssessment: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldOperation = defineObject({
  apiName: "FieldOperation",
  displayName: "Field Operation",
  pluralDisplayName: "Field Operations",
  description: "A scheduled or executed field work operation such as timber cruising, fire-protection support, seed collection, or log transport.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationCode: str(),
    operationType: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    assignedCrewId: str(),
    operationCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceRecord = defineObject({
  apiName: "ServiceRecord",
  displayName: "Service Record",
  pluralDisplayName: "Service Records",
  description: "An append-only record of completed service delivery for a field operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordCode: str(),
    recordTimestamp: ts(),
    workHoursLogged: dbl(),
    volumeProcessed: dbl(),
    notes: str(),
    complianceFlagged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAuditEntry = defineObject({
  apiName: "ComplianceAuditEntry",
  displayName: "Compliance Audit Entry",
  pluralDisplayName: "Compliance Audit Entrys",
  description: "An immutable audit ledger entry recording a governance decision or compliance check.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditCode: str(),
    auditTimestamp: ts(),
    decisionOutcome: str(),
    governorRuleId: str(),
    humanApprovalRequired: bool(),
    approverId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objForestStand = defineObject({
  apiName: "ForestStand",
  displayName: "Forest Stand",
  pluralDisplayName: "Forest Stands",
  description: "A geographic forest stand or management unit within the operational territory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    standCode: str(),
    regionName: str(),
    totalAreaHectares: dbl(),
    lastSurveyDate: ts(),
    accessPermitted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkServiceOrderHasStandSurvey = defineLink({
  apiName: "serviceOrderHasStandSurvey",
  one: {
    object: objServiceOrder,
    metadata: {
      apiName: "standSurveys",
      displayName: "standSurveys",
      pluralDisplayName: "standSurveys",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStandSurvey,
    metadata: {
      apiName: "serviceOrder",
      displayName: "serviceOrder",
      pluralDisplayName: "serviceOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStandSurveyCoversForestStand = defineLink({
  apiName: "standSurveyCoversForestStand",
  one: {
    object: objStandSurvey,
    metadata: {
      apiName: "forestStands",
      displayName: "forestStands",
      pluralDisplayName: "forestStands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForestStand,
    metadata: {
      apiName: "standSurvey",
      displayName: "standSurvey",
      pluralDisplayName: "standSurvey",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServiceOrderTriggersFieldOperation = defineLink({
  apiName: "serviceOrderTriggersFieldOperation",
  one: {
    object: objServiceOrder,
    metadata: {
      apiName: "fieldOperations",
      displayName: "fieldOperations",
      pluralDisplayName: "fieldOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldOperation,
    metadata: {
      apiName: "serviceOrder",
      displayName: "serviceOrder",
      pluralDisplayName: "serviceOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldOperationProducesServiceRecord = defineLink({
  apiName: "fieldOperationProducesServiceRecord",
  one: {
    object: objFieldOperation,
    metadata: {
      apiName: "serviceRecords",
      displayName: "serviceRecords",
      pluralDisplayName: "serviceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceRecord,
    metadata: {
      apiName: "fieldOperation",
      displayName: "fieldOperation",
      pluralDisplayName: "fieldOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServiceRecordSubjectToComplianceAudit = defineLink({
  apiName: "serviceRecordSubjectToComplianceAudit",
  one: {
    object: objServiceRecord,
    metadata: {
      apiName: "complianceAuditEntries",
      displayName: "complianceAuditEntries",
      pluralDisplayName: "complianceAuditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceAuditEntry,
    metadata: {
      apiName: "serviceRecord",
      displayName: "serviceRecord",
      pluralDisplayName: "serviceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIntakeServiceOrder = defineCreateObjectAction({
  objectType: objServiceOrder,
  apiName: "intake-service-order",
  displayName: "Intake Service Order",
  description: "Create and register a new forestry-support-service order from an incoming request.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    requestedServiceType: reqStr(),
    requestedByPartyId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductStandSurvey = defineCreateObjectAction({
  objectType: objStandSurvey,
  apiName: "conduct-stand-survey",
  displayName: "Conduct Stand Survey",
  description: "Record a new stand or forest condition survey linked to a service order.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surveyCode: reqStr(),
    standId: reqStr(),
    surveyTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleFieldOperation = defineCreateObjectAction({
  objectType: objFieldOperation,
  apiName: "schedule-field-operation",
  displayName: "Schedule Field Operation",
  description: "Create and schedule a field operation based on survey results and advisor recommendations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationCode: reqStr(),
    operationType: reqStr(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogServiceRecord = defineCreateObjectAction({
  objectType: objServiceRecord,
  apiName: "log-service-record",
  displayName: "Log Service Record",
  description: "Append a new service delivery record to the ledger for a completed field operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordCode: reqStr(),
    recordTimestamp: reqTs(),
    workHoursLogged: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitComplianceAudit = defineCreateObjectAction({
  objectType: objComplianceAuditEntry,
  apiName: "submit-compliance-audit",
  displayName: "Submit Compliance Audit",
  description: "Record a governance decision or compliance check outcome in the append-only audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditCode: reqStr(),
    auditTimestamp: reqTs(),
    decisionOutcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRequestHumanApproval = defineCreateObjectAction({
  objectType: objComplianceAuditEntry,
  apiName: "request-human-approval",
  displayName: "Request Human Approval",
  description: "Escalate a governance decision requiring human-in-the-loop approval before commit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditCode: reqStr(),
    auditTimestamp: reqTs(),
    decisionOutcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
