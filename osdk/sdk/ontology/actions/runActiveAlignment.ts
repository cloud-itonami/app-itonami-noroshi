import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runActiveAlignment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    alignmentDate: {
      displayName: 'AlignmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    alignmentOffsetUm: {
      displayName: 'AlignmentOffsetUm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    alignmentStep: {
      displayName: 'AlignmentStep';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    couplingEfficiencyDb: {
      displayName: 'CouplingEfficiencyDb';
      multiplicity: false;
      nullable: false;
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
    isAligned: {
      displayName: 'IsAligned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    yieldRate: {
      displayName: 'YieldRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Initiates or advances the active-alignment state machine for a photonic device, driving precision optical coupling via the active_alignment cell.
   */
  export interface Params {
    readonly alignmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly alignmentOffsetUm: ActionParam.PrimitiveType<'double'>;

    readonly alignmentStep: ActionParam.PrimitiveType<'string'>;

    readonly couplingEfficiencyDb: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAligned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yieldRate?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates or advances the active-alignment state machine for a photonic device, driving precision optical coupling via the active_alignment cell.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runActiveAlignment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runActiveAlignment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates or advances the active-alignment state machine for a photonic device, driving precision optical coupling via the active_alignment cell.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [alignmentDate]
 * @param {ActionParam.PrimitiveType<"double">} alignmentOffsetUm
 * @param {ActionParam.PrimitiveType<"string">} alignmentStep
 * @param {ActionParam.PrimitiveType<"double">} couplingEfficiencyDb
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAligned]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [yieldRate]
 */
export interface runActiveAlignment extends ActionDefinition<runActiveAlignment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runActiveAlignment';
    description: 'Initiates or advances the active-alignment state machine for a photonic device, driving precision optical coupling via the active_alignment cell.';
    displayName: 'Run Active Alignment';
    modifiedEntities: {
      ActiveAlignment: {
        created: true;
        modified: false;
      };
    };
    parameters: runActiveAlignment.ParamsDefinition;
    rid: 'ri.action.run-active-alignment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-active-alignment';

    signatures: runActiveAlignment.Signatures;
  };
  apiName: 'runActiveAlignment';
  type: 'action';
  unsanitizedApiName: 'run-active-alignment';
  osdkMetadata: typeof $osdkMetadata;
}

export const runActiveAlignment: runActiveAlignment = {
  apiName: 'runActiveAlignment',
  type: 'action',
  unsanitizedApiName: 'run-active-alignment',
  osdkMetadata: $osdkMetadata,
};
