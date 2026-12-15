export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7521" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-752-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.woodtreatmentfacilitycoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7521" as const;
export const ONTOLOGY_DISPLAY_NAME = "Wood Treatment Facility Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7521 (Wood Treaters): a governor-gated actor coordinates crew scheduling, treatment tasks, supply logistics, and audit-ledger records across a wood-treatment facility." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/wood-treatment-facility-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TreatmentFacility": "facilityId",
  "TreatmentTask": "taskId",
  "CrewMember": "crewMemberId",
  "SupplyOrder": "supplyOrderId",
  "AuditLedgerEntry": "ledgerEntryId",
  "GovernorPolicy": "policyId"
} as const;
export const ACTION_BINDINGS = {
  "schedule-treatment-task": {
    "objectType": "TreatmentTask",
    "primaryKey": "taskId"
  },
  "assign-crew-to-task": {
    "objectType": "TreatmentTask",
    "primaryKey": "taskId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "supplyOrderId"
  },
  "record-governor-decision": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "escalate-for-approval": {
    "objectType": "TreatmentTask",
    "primaryKey": "taskId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
