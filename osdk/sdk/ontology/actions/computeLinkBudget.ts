import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeLinkBudget {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dataRateGbps: {
      displayName: 'DataRateGbps';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    energyPerBitPj: {
      displayName: 'EnergyPerBitPj';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    linkDistanceKm: {
      displayName: 'LinkDistanceKm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    linkMarginDb: {
      displayName: 'LinkMarginDb';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    receiverType: {
      displayName: 'ReceiverType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetBer: {
      displayName: 'TargetBer';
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
   * Recalculates the optical link budget for a photonic device using Q-factor, thermal-noise, and PIN/APD receiver models from link_budget.kotoba.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dataRateGbps: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly energyPerBitPj?: ActionParam.PrimitiveType<'double'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly linkDistanceKm: ActionParam.PrimitiveType<'double'>;

    readonly linkMarginDb: ActionParam.PrimitiveType<'double'>;

    readonly receiverType?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetBer?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculates the optical link budget for a photonic device using Q-factor, thermal-noise, and PIN/APD receiver models from link_budget.kotoba.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeLinkBudget.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeLinkBudget.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recalculates the optical link budget for a photonic device using Q-factor, thermal-noise, and PIN/APD receiver models from link_budget.kotoba.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} dataRateGbps
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [energyPerBitPj]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} linkDistanceKm
 * @param {ActionParam.PrimitiveType<"double">} linkMarginDb
 * @param {ActionParam.PrimitiveType<"string">} [receiverType]
 * @param {ActionParam.PrimitiveType<"double">} [targetBer]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeLinkBudget extends ActionDefinition<computeLinkBudget.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeLinkBudget';
    description: 'Recalculates the optical link budget for a photonic device using Q-factor, thermal-noise, and PIN/APD receiver models from link_budget.kotoba.';
    displayName: 'Compute Link Budget';
    modifiedEntities: {
      OpticalLinkBudget: {
        created: true;
        modified: false;
      };
    };
    parameters: computeLinkBudget.ParamsDefinition;
    rid: 'ri.action.compute-link-budget';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-link-budget';

    signatures: computeLinkBudget.Signatures;
  };
  apiName: 'computeLinkBudget';
  type: 'action';
  unsanitizedApiName: 'compute-link-budget';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeLinkBudget: computeLinkBudget = {
  apiName: 'computeLinkBudget',
  type: 'action',
  unsanitizedApiName: 'compute-link-budget',
  osdkMetadata: $osdkMetadata,
};
