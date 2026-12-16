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
    alignedAt: {
      displayName: 'AlignedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    insertionLossDb: {
      displayName: 'InsertionLossDb';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isAligned: {
      displayName: 'IsAligned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInspected: {
      displayName: 'LastInspected';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    loopLabel: {
      displayName: 'LoopLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    returnLossDb: {
      displayName: 'ReturnLossDb';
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
  };

  /**
   * Runs the cable_endpoint inspection to measure insertion loss and return loss, updating lastInspected.
   */
  export interface Params {
    readonly alignedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly insertionLossDb: ActionParam.PrimitiveType<'double'>;

    readonly isAligned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInspected?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly loopLabel: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly returnLossDb: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the cable_endpoint inspection to measure insertion loss and return loss, updating lastInspected.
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
 * Runs the cable_endpoint inspection to measure insertion loss and return loss, updating lastInspected.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [alignedAt]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} insertionLossDb
 * @param {ActionParam.PrimitiveType<"boolean">} [isAligned]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspected]
 * @param {ActionParam.PrimitiveType<"string">} loopLabel
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} returnLossDb
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface inspectFibreLoop extends ActionDefinition<inspectFibreLoop.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'inspectFibreLoop';
    description: 'Runs the cable_endpoint inspection to measure insertion loss and return loss, updating lastInspected.';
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
