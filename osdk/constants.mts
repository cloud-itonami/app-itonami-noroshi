export const REPO_FULL_NAME = "cloud-itonami/app-itonami-noroshi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-noroshi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.noroshiphotonicisac" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiNoroshi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Noroshi Photonic-ISAC Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for the noroshi photonics-electronics convergence chip actor covering silicon-photonic CPO design, ISAC waveform engineering, optical link budgeting, and reliability qualification work" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/noroshi-photonic-isac-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PhotonicDevice": "entityId",
  "IsacWaveform": "entityId",
  "OpticalLinkBudget": "entityId",
  "ReliabilityQualification": "entityId",
  "FibreLoop": "entityId",
  "ActiveAlignment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "compute-link-budget": {
    "objectType": "OpticalLinkBudget",
    "primaryKey": "entityId"
  },
  "advance-qualification-phase": {
    "objectType": "ReliabilityQualification",
    "primaryKey": "entityId"
  },
  "run-active-alignment": {
    "objectType": "ActiveAlignment",
    "primaryKey": "entityId"
  },
  "register-isac-waveform": {
    "objectType": "IsacWaveform",
    "primaryKey": "entityId"
  },
  "inspect-fibre-loop": {
    "objectType": "FibreLoop",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
