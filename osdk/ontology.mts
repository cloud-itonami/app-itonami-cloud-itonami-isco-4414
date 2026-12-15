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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-4414 under ADR-2608130100 and ADR-0093.",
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

export const objScribingJob = defineObject({
  apiName: "ScribingJob",
  displayName: "Scribing Job",
  pluralDisplayName: "Scribing Jobs",
  description: "A unit of document-preparation work requested by a patron, tracked from intake through production and delivery.",
  primaryKeyPropertyApiName: "jobId",
  titlePropertyApiName: "jobId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jobId: str(),
    patronName: str(),
    documentType: str(),
    status: str(),
    priority: int(),
    deadline: ts(),
    isCertified: bool(),
    governorId: str(),
    patronId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionRobot = defineObject({
  apiName: "ProductionRobot",
  displayName: "Production Robot",
  pluralDisplayName: "Production Robots",
  description: "The physical printing, binding, and certified-copy robot that executes document production tasks under governor approval.",
  primaryKeyPropertyApiName: "robotId",
  titlePropertyApiName: "robotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotId: str(),
    robotName: str(),
    capabilities: str(),
    lastMaintenance: ts(),
    operationalStatus: str(),
    uptimeHours: dbl(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScribingGovernor = defineObject({
  apiName: "ScribingGovernor",
  displayName: "Scribing Governor",
  pluralDisplayName: "Scribing Governors",
  description: "The independent governance layer that gates actor-proposed actions, requiring human sign-off for high-risk or safety-critical operations.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorLevel: str(),
    humanSignOffRequired: bool(),
    lastAuditTimestamp: ts(),
    activePolicies: int(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPreparationRecord = defineObject({
  apiName: "PreparationRecord",
  displayName: "Preparation Record",
  pluralDisplayName: "Preparation Records",
  description: "An immutable audit entry capturing each step of the document preparation process, ensuring traceability and compliance.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    actionType: str(),
    actorId: str(),
    governorDecision: str(),
    executedAt: ts(),
    verificationHash: str(),
    jobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocumentBatch = defineObject({
  apiName: "DocumentBatch",
  displayName: "Document Batch",
  pluralDisplayName: "Document Batchs",
  description: "A grouped set of scribing jobs processed together on the production robot for efficiency.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    batchName: str(),
    jobCount: int(),
    startedAt: ts(),
    completedAt: ts(),
    robotId: str(),
    jobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPatronProfile = defineObject({
  apiName: "PatronProfile",
  displayName: "Patron Profile",
  pluralDisplayName: "Patron Profiles",
  description: "A registered profile for individuals or entities who request scribing and document preparation services.",
  primaryKeyPropertyApiName: "patronId",
  titlePropertyApiName: "patronId",
  implementsInterfaces: interfaceMapping,
  properties: {
    patronId: str(),
    displayName: str(),
    contactEmail: str(),
    registrationDate: ts(),
    totalJobsCompleted: int(),
    preferredTurnaround: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkJobAssignedToBatch = defineLink({
  apiName: "jobAssignedToBatch",
  one: {
    object: objScribingJob,
    metadata: {
      apiName: "batchJobs",
      displayName: "batchJobs",
      pluralDisplayName: "batchJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentBatch,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkBatchExecutedByRobot = defineLink({
  apiName: "batchExecutedByRobot",
  one: {
    object: objDocumentBatch,
    metadata: {
      apiName: "robotBatches",
      displayName: "robotBatches",
      pluralDisplayName: "robotBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionRobot,
    metadata: {
      apiName: "parentRobot",
      displayName: "parentRobot",
      pluralDisplayName: "parentRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkGovernorOverseesJob = defineLink({
  apiName: "governorOverseesJob",
  one: {
    object: objScribingGovernor,
    metadata: {
      apiName: "governedJobs",
      displayName: "governedJobs",
      pluralDisplayName: "governedJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScribingJob,
    metadata: {
      apiName: "overseeingGovernor",
      displayName: "overseeingGovernor",
      pluralDisplayName: "overseeingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkJobRecordedInPreparation = defineLink({
  apiName: "jobRecordedInPreparation",
  one: {
    object: objScribingJob,
    metadata: {
      apiName: "jobRecords",
      displayName: "jobRecords",
      pluralDisplayName: "jobRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPreparationRecord,
    metadata: {
      apiName: "parentJob",
      displayName: "parentJob",
      pluralDisplayName: "parentJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkPatronSubmittedJob = defineLink({
  apiName: "patronSubmittedJob",
  one: {
    object: objPatronProfile,
    metadata: {
      apiName: "patronJobs",
      displayName: "patronJobs",
      pluralDisplayName: "patronJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScribingJob,
    metadata: {
      apiName: "submittingPatron",
      displayName: "submittingPatron",
      pluralDisplayName: "submittingPatron",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "patronId",
});

export const actionProposeProductionAction = defineCreateObjectAction({
  objectType: objScribingJob,
  apiName: "propose-production-action",
  displayName: "Propose Production Action",
  description: "Allows the actor to propose a production action for a scribing job, which is then routed to the Scribing Governor for gating.",
  status: "active",
  parameterConfiguration: {
    jobId: reqStr(),
    patronName: reqStr(),
    documentType: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernedJob = defineCreateObjectAction({
  objectType: objScribingJob,
  apiName: "approve-governed-job",
  displayName: "Approve Governed Job",
  description: "Requires human sign-off to approve a high-risk or safety-critical scribing job before robot execution.",
  status: "active",
  parameterConfiguration: {
    jobId: reqStr(),
    patronName: reqStr(),
    documentType: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignRobotToBatch = defineCreateObjectAction({
  objectType: objDocumentBatch,
  apiName: "assign-robot-to-batch",
  displayName: "Assign Robot to Batch",
  description: "Assigns a specific production robot to a document batch for execution.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    batchName: reqStr(),
    jobCount: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogPreparationStep = defineCreateObjectAction({
  objectType: objPreparationRecord,
  apiName: "log-preparation-step",
  displayName: "Log Preparation Step",
  description: "Creates an immutable audit record documenting each step of the document preparation pipeline.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterNewPatron = defineCreateObjectAction({
  objectType: objPatronProfile,
  apiName: "register-new-patron",
  displayName: "Register New Patron",
  description: "Registers a new individual or entity as a patron for scribing and document preparation services.",
  status: "active",
  parameterConfiguration: {
    patronId: reqStr(),
    displayName: reqStr(),
    contactEmail: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteBatchProduction = defineCreateObjectAction({
  objectType: objDocumentBatch,
  apiName: "complete-batch-production",
  displayName: "Complete Batch Production",
  description: "Marks a document batch as fully produced and ready for delivery verification.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    batchName: reqStr(),
    jobCount: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
