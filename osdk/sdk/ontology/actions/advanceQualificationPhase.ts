import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceQualificationPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    campaignName: {
      displayName: 'CampaignName';
      multiplicity: false;
      nullable: false;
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
    failureCount: {
      displayName: 'FailureCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isQualified: {
      displayName: 'IsQualified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    mtbfHours: {
      displayName: 'MtbfHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    sampleCount: {
      displayName: 'SampleCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    testPhase: {
      displayName: 'TestPhase';
      multiplicity: false;
      nullable: false;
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
   * Transitions a reliability qualification campaign to the next test phase (burn-in → HAST → ESD → final) per the reliability_qual state machine.
   */
  export interface Params {
    readonly campaignName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly failureCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isQualified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly mtbfHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly sampleCount: ActionParam.PrimitiveType<'integer'>;

    readonly testPhase: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a reliability qualification campaign to the next test phase (burn-in → HAST → ESD → final) per the reliability_qual state machine.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceQualificationPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceQualificationPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a reliability qualification campaign to the next test phase (burn-in → HAST → ESD → final) per the reliability_qual state machine.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} campaignName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [failureCount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isQualified]
 * @param {ActionParam.PrimitiveType<"double">} [mtbfHours]
 * @param {ActionParam.PrimitiveType<"integer">} sampleCount
 * @param {ActionParam.PrimitiveType<"string">} testPhase
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceQualificationPhase extends ActionDefinition<advanceQualificationPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceQualificationPhase';
    description: 'Transitions a reliability qualification campaign to the next test phase (burn-in → HAST → ESD → final) per the reliability_qual state machine.';
    displayName: 'Advance Qualification Phase';
    modifiedEntities: {
      ReliabilityQualification: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceQualificationPhase.ParamsDefinition;
    rid: 'ri.action.advance-qualification-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-qualification-phase';

    signatures: advanceQualificationPhase.Signatures;
  };
  apiName: 'advanceQualificationPhase';
  type: 'action';
  unsanitizedApiName: 'advance-qualification-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceQualificationPhase: advanceQualificationPhase = {
  apiName: 'advanceQualificationPhase',
  type: 'action',
  unsanitizedApiName: 'advance-qualification-phase',
  osdkMetadata: $osdkMetadata,
};
