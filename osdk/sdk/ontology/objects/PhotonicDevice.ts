import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OpticalLinkBudget } from './OpticalLinkBudget.js';
import type { IsacWaveform } from './IsacWaveform.js';
import type { ReliabilityQualification } from './ReliabilityQualification.js';
import type { FibreLoop } from './FibreLoop.js';
import type { ActiveAlignment } from './ActiveAlignment.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PhotonicDevice {
  export type PropertyKeys =
    | 'createdAt'
    | 'designRevision'
    | 'deviceName'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isProductionReady'
    | 'modulationFormat'
    | 'packagingType'
    | 'updatedAt'
    | 'validationDigest'
    | 'wavelengthNm';

  export interface Links {
    readonly alignments: ActiveAlignment.ObjectSet;
    readonly fibreLoop: $SingleLinkAccessor<FibreLoop>;
    readonly linkBudgets: OpticalLinkBudget.ObjectSet;
    readonly qualifications: ReliabilityQualification.ObjectSet;
    readonly waveforms: IsacWaveform.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DesignRevision'
     */
    readonly designRevision: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeviceName'
     */
    readonly deviceName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsProductionReady'
     */
    readonly isProductionReady: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModulationFormat'
     */
    readonly modulationFormat: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PackagingType'
     */
    readonly packagingType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WavelengthNm'
     */
    readonly wavelengthNm: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PhotonicDevice, PhotonicDevice.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PhotonicDevice.Props = keyof PhotonicDevice.Props,
  > = $Osdk.Instance<PhotonicDevice, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PhotonicDevice.Props = keyof PhotonicDevice.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PhotonicDevice extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PhotonicDevice';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PhotonicDevice.ObjectSet;
    props: PhotonicDevice.Props;
    linksType: PhotonicDevice.Links;
    strictProps: PhotonicDevice.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PhotonicDevice';
    description: 'A silicon-photonic or co-packaged-optics (CPO) communication chip design artifact within the noroshi convergence line.';
    displayName: 'Photonic Device';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      alignments: $ObjectMetadata.Link<ActiveAlignment, true>;
      fibreLoop: $ObjectMetadata.Link<FibreLoop, false>;
      linkBudgets: $ObjectMetadata.Link<OpticalLinkBudget, true>;
      qualifications: $ObjectMetadata.Link<ReliabilityQualification, true>;
      waveforms: $ObjectMetadata.Link<IsacWaveform, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DesignRevision'
       */
      designRevision: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeviceName'
       */
      deviceName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsProductionReady'
       */
      isProductionReady: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModulationFormat'
       */
      modulationFormat: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PackagingType'
       */
      packagingType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WavelengthNm'
       */
      wavelengthNm: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.PhotonicDevice';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PhotonicDevice = {
  type: 'object',
  apiName: 'PhotonicDevice',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PhotonicDevice',
  },
} satisfies PhotonicDevice & { internalDoNotUseMetadata: { rid: string } } as PhotonicDevice;
