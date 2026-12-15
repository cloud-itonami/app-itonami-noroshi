import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerIsacWaveform {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    carrierFrequencyHz: {
      displayName: 'CarrierFrequencyHz';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    communicationCapacityGbps: {
      displayName: 'CommunicationCapacityGbps';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sensingRangeKm: {
      displayName: 'SensingRangeKm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    subcarrierCount: {
      displayName: 'SubcarrierCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    symbolDurationUs: {
      displayName: 'SymbolDurationUs';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    waveformName: {
      displayName: 'WaveformName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new OFDM-JCAS waveform definition into the ontology for use in integrated sensing-and-communication simulations.
   */
  export interface Params {
    readonly carrierFrequencyHz?: ActionParam.PrimitiveType<'double'> | null;

    readonly communicationCapacityGbps?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sensingRangeKm?: ActionParam.PrimitiveType<'double'> | null;

    readonly subcarrierCount: ActionParam.PrimitiveType<'integer'>;

    readonly symbolDurationUs: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waveformName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new OFDM-JCAS waveform definition into the ontology for use in integrated sensing-and-communication simulations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerIsacWaveform.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerIsacWaveform.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new OFDM-JCAS waveform definition into the ontology for use in integrated sensing-and-communication simulations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [carrierFrequencyHz]
 * @param {ActionParam.PrimitiveType<"double">} [communicationCapacityGbps]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [sensingRangeKm]
 * @param {ActionParam.PrimitiveType<"integer">} subcarrierCount
 * @param {ActionParam.PrimitiveType<"double">} symbolDurationUs
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} waveformName
 */
export interface registerIsacWaveform extends ActionDefinition<registerIsacWaveform.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerIsacWaveform';
    description: 'Registers a new OFDM-JCAS waveform definition into the ontology for use in integrated sensing-and-communication simulations.';
    displayName: 'Register ISAC Waveform';
    modifiedEntities: {
      IsacWaveform: {
        created: true;
        modified: false;
      };
    };
    parameters: registerIsacWaveform.ParamsDefinition;
    rid: 'ri.action.register-isac-waveform';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-isac-waveform';

    signatures: registerIsacWaveform.Signatures;
  };
  apiName: 'registerIsacWaveform';
  type: 'action';
  unsanitizedApiName: 'register-isac-waveform';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerIsacWaveform: registerIsacWaveform = {
  apiName: 'registerIsacWaveform',
  type: 'action',
  unsanitizedApiName: 'register-isac-waveform',
  osdkMetadata: $osdkMetadata,
};
