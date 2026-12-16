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
    alignmentAxis: {
      displayName: 'AlignmentAxis';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isConverged: {
      displayName: 'IsConverged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    offsetUm: {
      displayName: 'OffsetUm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pidD: {
      displayName: 'PidD';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    pidI: {
      displayName: 'PidI';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    pidP: {
      displayName: 'PidP';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Executes the active_alignment state machine to converge the PID-controlled alignment of a photonic die.
   */
  export interface Params {
    readonly alignmentAxis: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConverged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly offsetUm: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pidD?: ActionParam.PrimitiveType<'double'> | null;

    readonly pidI?: ActionParam.PrimitiveType<'double'> | null;

    readonly pidP: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes the active_alignment state machine to converge the PID-controlled alignment of a photonic die.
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
 * Executes the active_alignment state machine to converge the PID-controlled alignment of a photonic die.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} alignmentAxis
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConverged]
 * @param {ActionParam.PrimitiveType<"double">} offsetUm
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} [pidD]
 * @param {ActionParam.PrimitiveType<"double">} [pidI]
 * @param {ActionParam.PrimitiveType<"double">} pidP
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runActiveAlignment extends ActionDefinition<runActiveAlignment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runActiveAlignment';
    description: 'Executes the active_alignment state machine to converge the PID-controlled alignment of a photonic die.';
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
