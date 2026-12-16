<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-noroshi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-noroshi-v1`
- **Display Name**: Noroshi Photonic Convergence Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `noroshiPhotonicConvergenceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `noroshiPhotonicConvergenceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PhotonicDevice` (PK: `entityId`) — A silicon-photonic or co-packaged-optics (CPO) communication chip design artifact within the noroshi convergence pipeline.
- `IsacWaveform` (PK: `entityId`) — An integrated sensing-and-communication waveform artifact that encodes both radar-like detection and data transmission into a single optical emission.
- `OpticalLinkBudget` (PK: `entityId`) — Computed link-budget artifact for an optical communication link, capturing margin, energy-per-bit, and BER targets.
- `FibreLoop` (PK: `entityId`) — A physical fibre-loop test artifact used for active-alignment and endpoint inspection within the watatsuna cable medium.
- `ReliabilityQualification` (PK: `entityId`) — A qualification-phase artifact tracking the reliability testing and phase progression for a photonic device.
- `ActiveAlignment` (PK: `entityId`) — An active-alignment procedure artifact that records the precision alignment of a photonic die to a fibre or package substrate.
