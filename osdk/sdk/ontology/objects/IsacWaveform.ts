import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PhotonicDevice } from './PhotonicDevice.js';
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

export namespace IsacWaveform {
  export type PropertyKeys =
    | 'carrierFrequencyHz'
    | 'communicationCapacityGbps'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'sensingRangeKm'
    | 'subcarrierCount'
    | 'symbolDurationUs'
    | 'updatedAt'
    | 'validationDigest'
    | 'waveformName';

  export interface Links {
    readonly device: $SingleLinkAccessor<PhotonicDevice>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CarrierFrequencyHz'
     */
    readonly carrierFrequencyHz: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CommunicationCapacityGbps'
     */
    readonly communicationCapacityGbps: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'SensingRangeKm'
     */
    readonly sensingRangeKm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubcarrierCount'
     */
    readonly subcarrierCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SymbolDurationUs'
     */
    readonly symbolDurationUs: $PropType['double'] | undefined;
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
     *   display name: 'WaveformName'
     */
    readonly waveformName: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IsacWaveform, IsacWaveform.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IsacWaveform.Props = keyof IsacWaveform.Props,
  > = $Osdk.Instance<IsacWaveform, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IsacWaveform.Props = keyof IsacWaveform.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IsacWaveform extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IsacWaveform';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IsacWaveform.ObjectSet;
    props: IsacWaveform.Props;
    linksType: IsacWaveform.Links;
    strictProps: IsacWaveform.StrictProps;
    requiredProps: 'entityId';
    apiName: 'IsacWaveform';
    description: 'An OFDM-JCAS integrated sensing-and-communication waveform definition enabling simultaneous data transmission and range-Doppler target detection.';
    displayName: 'ISAC Waveform';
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
      device: $ObjectMetadata.Link<PhotonicDevice, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CarrierFrequencyHz'
       */
      carrierFrequencyHz: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommunicationCapacityGbps'
       */
      communicationCapacityGbps: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'SensingRangeKm'
       */
      sensingRangeKm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubcarrierCount'
       */
      subcarrierCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SymbolDurationUs'
       */
      symbolDurationUs: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'WaveformName'
       */
      waveformName: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.IsacWaveform';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const IsacWaveform = {
  type: 'object',
  apiName: 'IsacWaveform',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IsacWaveform',
  },
} satisfies IsacWaveform & { internalDoNotUseMetadata: { rid: string } } as IsacWaveform;
