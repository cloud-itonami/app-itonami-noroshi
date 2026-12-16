import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPhotonicDevice = defineObject({
  apiName: "PhotonicDevice",
  displayName: "Photonic Device",
  pluralDisplayName: "Photonic Devices",
  description: "A silicon-photonic or co-packaged-optics (CPO) communication chip design artifact within the noroshi convergence pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deviceName: str(),
    wavelengthNm: dbl(),
    modulationFormat: str(),
    designRevision: str(),
    isCpo: bool(),
    lastModified: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIsacWaveform = defineObject({
  apiName: "IsacWaveform",
  displayName: "ISAC Waveform",
  pluralDisplayName: "ISAC Waveforms",
  description: "An integrated sensing-and-communication waveform artifact that encodes both radar-like detection and data transmission into a single optical emission.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    waveformLabel: str(),
    symbolRateGbaud: dbl(),
    sensingGainDb: dbl(),
    commCapacityGbps: dbl(),
    isRegistered: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOpticalLinkBudget = defineObject({
  apiName: "OpticalLinkBudget",
  displayName: "Optical Link Budget",
  pluralDisplayName: "Optical Link Budgets",
  description: "Computed link-budget artifact for an optical communication link, capturing margin, energy-per-bit, and BER targets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    linkDistanceKm: dbl(),
    marginDb: dbl(),
    energyPerBitPj: dbl(),
    targetBer: dbl(),
    qFactor: dbl(),
    computedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFibreLoop = defineObject({
  apiName: "FibreLoop",
  displayName: "Fibre Loop",
  pluralDisplayName: "Fibre Loops",
  description: "A physical fibre-loop test artifact used for active-alignment and endpoint inspection within the watatsuna cable medium.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    loopLabel: str(),
    insertionLossDb: dbl(),
    returnLossDb: dbl(),
    isAligned: bool(),
    alignedAt: ts(),
    lastInspected: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReliabilityQualification = defineObject({
  apiName: "ReliabilityQualification",
  displayName: "Reliability Qualification",
  pluralDisplayName: "Reliability Qualifications",
  description: "A qualification-phase artifact tracking the reliability testing and phase progression for a photonic device.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    qualificationPhase: str(),
    testDurationHours: int(),
    failureCount: int(),
    isQualified: bool(),
    qualifiedAt: ts(),
    startedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActiveAlignment = defineObject({
  apiName: "ActiveAlignment",
  displayName: "Active Alignment",
  pluralDisplayName: "Active Alignments",
  description: "An active-alignment procedure artifact that records the precision alignment of a photonic die to a fibre or package substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    alignmentAxis: str(),
    offsetUm: dbl(),
    pidP: dbl(),
    pidI: dbl(),
    pidD: dbl(),
    isConverged: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkDeviceRequiresQualification = defineLink({
  apiName: "deviceRequiresQualification",
  one: {
    object: objPhotonicDevice,
    metadata: {
      apiName: "qualificationRecords",
      displayName: "qualificationRecords",
      pluralDisplayName: "qualificationRecords",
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

export const linkWaveformModulatesDevice = defineLink({
  apiName: "waveformModulatesDevice",
  one: {
    object: objIsacWaveform,
    metadata: {
      apiName: "modulatingDevices",
      displayName: "modulatingDevices",
      pluralDisplayName: "modulatingDevices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhotonicDevice,
    metadata: {
      apiName: "waveform",
      displayName: "waveform",
      pluralDisplayName: "waveform",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFibreLoopAlignsDevice = defineLink({
  apiName: "fibreLoopAlignsDevice",
  one: {
    object: objFibreLoop,
    metadata: {
      apiName: "alignedDevices",
      displayName: "alignedDevices",
      pluralDisplayName: "alignedDevices",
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

export const linkLinkBudgetUsesWaveform = defineLink({
  apiName: "linkBudgetUsesWaveform",
  one: {
    object: objOpticalLinkBudget,
    metadata: {
      apiName: "sourceWaveforms",
      displayName: "sourceWaveforms",
      pluralDisplayName: "sourceWaveforms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIsacWaveform,
    metadata: {
      apiName: "linkBudget",
      displayName: "linkBudget",
      pluralDisplayName: "linkBudget",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "noroshiPhotonicConvergenceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "noroshiPhotonicConvergenceGovernedRecords",
      displayName: "noroshiPhotonicConvergenceGovernedRecords",
      pluralDisplayName: "noroshiPhotonicConvergenceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhotonicDevice,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "noroshiPhotonicConvergenceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "noroshiPhotonicConvergenceDomainItems",
      displayName: "noroshiPhotonicConvergenceDomainItems",
      pluralDisplayName: "noroshiPhotonicConvergenceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhotonicDevice,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterIsacWaveform = defineCreateObjectAction({
  objectType: objIsacWaveform,
  apiName: "register-isac-waveform",
  displayName: "Register ISAC Waveform",
  description: "Registers a new ISAC waveform into the noroshi lexicon, setting isRegistered to true and recording the registration timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    waveformLabel: reqStr(),
    symbolRateGbaud: reqDbl(),
    sensingGainDb: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeLinkBudget = defineCreateObjectAction({
  objectType: objOpticalLinkBudget,
  apiName: "compute-link-budget",
  displayName: "Compute Link Budget",
  description: "Executes the link_budget method to compute margin, energy-per-bit, and Q-factor for a given optical span.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    linkDistanceKm: reqDbl(),
    marginDb: reqDbl(),
    energyPerBitPj: reqDbl(),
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
  description: "Runs the cable_endpoint inspection to measure insertion loss and return loss, updating lastInspected.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    loopLabel: reqStr(),
    insertionLossDb: reqDbl(),
    returnLossDb: reqDbl(),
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
  description: "Executes the active_alignment state machine to converge the PID-controlled alignment of a photonic die.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    alignmentAxis: reqStr(),
    offsetUm: reqDbl(),
    pidP: reqDbl(),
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
  description: "Transitions the reliability qualification record to the next phase (HAST → ESD → LIFETIME) and increments testDurationHours.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    qualificationPhase: reqStr(),
    testDurationHours: reqInt(),
    failureCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
