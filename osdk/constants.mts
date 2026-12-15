export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0240" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-024-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.forestrysupportservices" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0240" as const;
export const ONTOLOGY_DISPLAY_NAME = "Support Services To Forestry Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous, compliant coordination of contract forestry-support-service operations from service-order intake through field work to compliance audit." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/forestry-support-services-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ServiceOrder": "entityId",
  "StandSurvey": "entityId",
  "FieldOperation": "entityId",
  "ServiceRecord": "entityId",
  "ComplianceAuditEntry": "entityId",
  "ForestStand": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-service-order": {
    "objectType": "ServiceOrder",
    "primaryKey": "entityId"
  },
  "conduct-stand-survey": {
    "objectType": "StandSurvey",
    "primaryKey": "entityId"
  },
  "schedule-field-operation": {
    "objectType": "FieldOperation",
    "primaryKey": "entityId"
  },
  "log-service-record": {
    "objectType": "ServiceRecord",
    "primaryKey": "entityId"
  },
  "submit-compliance-audit": {
    "objectType": "ComplianceAuditEntry",
    "primaryKey": "entityId"
  },
  "request-human-approval": {
    "objectType": "ComplianceAuditEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
