import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace inspectFibreLoop {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    endpointCount: {
      displayName: 'EndpointCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInspection: {
      displayName: 'LastInspection';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    loopLengthKm: {
      displayName: 'LoopLengthKm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    loopName: {
      displayName: 'LoopName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signalLossDb: {
      displayName: 'SignalLossDb';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Records a physical inspection of a fibre loop segment, updating signal-loss measurements and active status per the fibre_loop cell.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointCount: ActionParam.PrimitiveType<'integer'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInspection?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly loopLengthKm: ActionParam.PrimitiveType<'double'>;

    readonly loopName: ActionParam.PrimitiveType<'string'>;

    readonly signalLossDb?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a physical inspection of a fibre loop segment, updating signal-loss measurements and active status per the fibre_loop cell.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: inspectFibreLoop.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<inspectFibreLoop.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a physical inspection of a fibre loop segment, updating signal-loss measurements and active status per the fibre_loop cell.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} endpointCount
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspection]
 * @param {ActionParam.PrimitiveType<"double">} loopLengthKm
 * @param {ActionParam.PrimitiveType<"string">} loopName
 * @param {ActionParam.PrimitiveType<"double">} [signalLossDb]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface inspectFibreLoop extends ActionDefinition<inspectFibreLoop.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'inspectFibreLoop';
    description: 'Records a physical inspection of a fibre loop segment, updating signal-loss measurements and active status per the fibre_loop cell.';
    displayName: 'Inspect Fibre Loop';
    modifiedEntities: {
      FibreLoop: {
        created: true;
        modified: false;
      };
    };
    parameters: inspectFibreLoop.ParamsDefinition;
    rid: 'ri.action.inspect-fibre-loop';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'inspect-fibre-loop';

    signatures: inspectFibreLoop.Signatures;
  };
  apiName: 'inspectFibreLoop';
  type: 'action';
  unsanitizedApiName: 'inspect-fibre-loop';
  osdkMetadata: typeof $osdkMetadata;
}

export const inspectFibreLoop: inspectFibreLoop = {
  apiName: 'inspectFibreLoop',
  type: 'action',
  unsanitizedApiName: 'inspect-fibre-loop',
  osdkMetadata: $osdkMetadata,
};
