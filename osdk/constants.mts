export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4414" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-441-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.scribingdocumentpreparation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4414" as const;
export const ONTOLOGY_DISPLAY_NAME = "Scribing & Document Preparation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent scribing and document-preparation practice where a printing/binding/certified-copy robot produces physical documents under a governor-gated actor, maintaining its own prepa" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/scribing-document-preparation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ScribingJob": "jobId",
  "ProductionRobot": "robotId",
  "ScribingGovernor": "governorId",
  "PreparationRecord": "recordId",
  "DocumentBatch": "batchId",
  "PatronProfile": "patronId"
} as const;
export const ACTION_BINDINGS = {
  "propose-production-action": {
    "objectType": "ScribingJob",
    "primaryKey": "jobId"
  },
  "approve-governed-job": {
    "objectType": "ScribingJob",
    "primaryKey": "jobId"
  },
  "assign-robot-to-batch": {
    "objectType": "DocumentBatch",
    "primaryKey": "batchId"
  },
  "log-preparation-step": {
    "objectType": "PreparationRecord",
    "primaryKey": "recordId"
  },
  "register-new-patron": {
    "objectType": "PatronProfile",
    "primaryKey": "patronId"
  },
  "complete-batch-production": {
    "objectType": "DocumentBatch",
    "primaryKey": "batchId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
