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
  description: "Common governed interface for cloud-itonami/app-itonami-noroshi under ADR-2608130100 and ADR-0093.",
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

export const objPhotonicDevice = defineObject({
  apiName: "PhotonicDevice",
  displayName: "Photonic Device",
  pluralDisplayName: "Photonic Devices",
  description: "A silicon-photonic or co-packaged-optics (CPO) communication chip design artifact within the noroshi convergence line.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deviceName: str(),
    wavelengthNm: dbl(),
    modulationFormat: str(),
    packagingType: str(),
    designRevision: int(),
    isProductionReady: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIsacWaveform = defineObject({
  apiName: "IsacWaveform",
  displayName: "ISAC Waveform",
  pluralDisplayName: "ISAC Waveforms",
  description: "An OFDM-JCAS integrated sensing-and-communication waveform definition enabling simultaneous data transmission and range-Doppler target detection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    waveformName: str(),
    subcarrierCount: int(),
    symbolDurationUs: dbl(),
    carrierFrequencyHz: dbl(),
    sensingRangeKm: dbl(),
    communicationCapacityGbps: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOpticalLinkBudget = defineObject({
  apiName: "OpticalLinkBudget",
  displayName: "Optical Link Budget",
  pluralDisplayName: "Optical Link Budgets",
  description: "Computed optical link budget for a photonic communication link, including margin, energy-per-bit, and receiver sensitivity derived from Q-factor and thermal-noise analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    linkDistanceKm: dbl(),
    dataRateGbps: dbl(),
    linkMarginDb: dbl(),
    energyPerBitPj: dbl(),
    targetBer: dbl(),
    receiverType: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReliabilityQualification = defineObject({
  apiName: "ReliabilityQualification",
  displayName: "Reliability Qualification",
  pluralDisplayName: "Reliability Qualifications",
  description: "A qualification campaign record for a photonic device, tracking test phases, failure rates, and pass/fail status against reliability standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignName: str(),
    testPhase: str(),
    sampleCount: int(),
    failureCount: int(),
    mtbfHours: dbl(),
    isQualified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFibreLoop = defineObject({
  apiName: "FibreLoop",
  displayName: "Fibre Loop",
  pluralDisplayName: "Fibre Loops",
  description: "A submarine or terrestrial fibre-optic loop segment within the watatsuna cable medium, tracking physical topology and signal integrity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    loopName: str(),
    loopLengthKm: dbl(),
    endpointCount: int(),
    signalLossDb: dbl(),
    isActive: bool(),
    lastInspection: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActiveAlignment = defineObject({
  apiName: "ActiveAlignment",
  displayName: "Active Alignment",
  pluralDisplayName: "Active Alignments",
  description: "An active-alignment process record for precision optical coupling between a photonic die and a fibre or lens array, tracking alignment state and yield.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    alignmentStep: str(),
    alignmentOffsetUm: dbl(),
    couplingEfficiencyDb: dbl(),
    yieldRate: dbl(),
    isAligned: bool(),
    alignmentDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeviceHasLinkBudget = defineLink({
  apiName: "deviceHasLinkBudget",
  one: {
    object: objPhotonicDevice,
    metadata: {
      apiName: "linkBudgets",
      displayName: "linkBudgets",
      pluralDisplayName: "linkBudgets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOpticalLinkBudget,
    metadata: {
      apiName: "device",
      displayName: "device",
      pluralDisplayName: "device",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeviceUsesWaveform = defineLink({
  apiName: "deviceUsesWaveform",
  one: {
    object: objPhotonicDevice,
    metadata: {
      apiName: "waveforms",
      displayName: "waveforms",
      pluralDisplayName: "waveforms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIsacWaveform,
    metadata: {
      apiName: "device",
      displayName: "device",
      pluralDisplayName: "device",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeviceQualificationRecord = defineLink({
  apiName: "deviceQualificationRecord",
  one: {
    object: objPhotonicDevice,
    metadata: {
      apiName: "qualifications",
      displayName: "qualifications",
      pluralDisplayName: "qualifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReliabilityQualification,
    metadata: {
      apiName: "device",
      displayName: "device",
      pluralDisplayName: "device",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFibreLoopCarriesDevice = defineLink({
  apiName: "fibreLoopCarriesDevice",
  one: {
    object: objFibreLoop,
    metadata: {
      apiName: "devices",
      displayName: "devices",
      pluralDisplayName: "devices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhotonicDevice,
    metadata: {
      apiName: "fibreLoop",
      displayName: "fibreLoop",
      pluralDisplayName: "fibreLoop",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeviceAlignmentProcess = defineLink({
  apiName: "deviceAlignmentProcess",
  one: {
    object: objPhotonicDevice,
    metadata: {
      apiName: "alignments",
      displayName: "alignments",
      pluralDisplayName: "alignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActiveAlignment,
    metadata: {
      apiName: "device",
      displayName: "device",
      pluralDisplayName: "device",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionComputeLinkBudget = defineCreateObjectAction({
  objectType: objOpticalLinkBudget,
  apiName: "compute-link-budget",
  displayName: "Compute Link Budget",
  description: "Recalculates the optical link budget for a photonic device using Q-factor, thermal-noise, and PIN/APD receiver models from link_budget.kotoba.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    linkDistanceKm: reqDbl(),
    dataRateGbps: reqDbl(),
    linkMarginDb: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceQualificationPhase = defineCreateObjectAction({
  objectType: objReliabilityQualification,
  apiName: "advance-qualification-phase",
  displayName: "Advance Qualification Phase",
  description: "Transitions a reliability qualification campaign to the next test phase (burn-in → HAST → ESD → final) per the reliability_qual state machine.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignName: reqStr(),
    testPhase: reqStr(),
    sampleCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunActiveAlignment = defineCreateObjectAction({
  objectType: objActiveAlignment,
  apiName: "run-active-alignment",
  displayName: "Run Active Alignment",
  description: "Initiates or advances the active-alignment state machine for a photonic device, driving precision optical coupling via the active_alignment cell.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    alignmentStep: reqStr(),
    alignmentOffsetUm: reqDbl(),
    couplingEfficiencyDb: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterIsacWaveform = defineCreateObjectAction({
  objectType: objIsacWaveform,
  apiName: "register-isac-waveform",
  displayName: "Register ISAC Waveform",
  description: "Registers a new OFDM-JCAS waveform definition into the ontology for use in integrated sensing-and-communication simulations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    waveformName: reqStr(),
    subcarrierCount: reqInt(),
    symbolDurationUs: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInspectFibreLoop = defineCreateObjectAction({
  objectType: objFibreLoop,
  apiName: "inspect-fibre-loop",
  displayName: "Inspect Fibre Loop",
  description: "Records a physical inspection of a fibre loop segment, updating signal-loss measurements and active status per the fibre_loop cell.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    loopName: reqStr(),
    loopLengthKm: reqDbl(),
    endpointCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
