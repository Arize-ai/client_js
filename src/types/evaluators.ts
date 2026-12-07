import type { components } from "../__generated__/api/v2";

export type EvaluatorType = components["schemas"]["EvaluatorType"];

export type EvaluatorDirection = components["schemas"]["OptimizationDirection"];

export type EvaluatorDataGranularity = components["schemas"]["DataGranularity"];

export type ManagedCodeEvaluator =
  components["schemas"]["ManagedCodeEvaluator"];

export type StaticParam =
  | { name: string; type: "STRING"; defaultValue: string }
  | { name: string; type: "STRING_ARRAY"; defaultValue: string[] }
  | { name: string; type: "REGEX"; defaultValue: string };

export interface EvaluatorLlmConfig {
  aiIntegrationId: string;
  modelName: string;
  invocationParameters: Record<string, unknown>;
  providerParameters: Record<string, unknown>;
}

export interface TemplateConfig {
  name: string;
  template: string;
  includeExplanations: boolean;
  useFunctionCalling: boolean;
  classificationChoices?: Record<string, number> | null;
  direction?: EvaluatorDirection | null;
  dataGranularity?: EvaluatorDataGranularity | null;
  llmConfig: EvaluatorLlmConfig;
}

/**
 * Write-only template configuration used when creating a template evaluator or
 * a new template version.
 *
 * Unlike {@link TemplateConfig} — the response entity, whose
 * `classificationChoices` is nullable to accommodate legacy freeform
 * evaluators — `classificationChoices` is required here and must be a
 * non-empty map of choice label to numeric score (e.g. `{ relevant: 1,
 * irrelevant: 0 }`). Keeping this a distinct type stops callers from feeding a
 * read-back config straight into a create call without supplying choices.
 */
export interface TemplateConfigInput {
  name: string;
  template: string;
  includeExplanations: boolean;
  useFunctionCalling: boolean;
  classificationChoices: Record<string, number>;
  direction?: EvaluatorDirection | null;
  dataGranularity?: EvaluatorDataGranularity | null;
  llmConfig: EvaluatorLlmConfig;
}

export interface ManagedCodeConfig {
  type: "MANAGED";
  name: string;
  managedEvaluator: ManagedCodeEvaluator;
  variables: string[];
  staticParams?: StaticParam[];
  dataGranularity?: EvaluatorDataGranularity | null;
  queryFilter?: string | null;
}

export interface CustomCodeConfig {
  type: "CUSTOM";
  name: string;
  code: string;
  imports?: string | null;
  variables: string[];
  staticParams?: StaticParam[];
  dataGranularity?: EvaluatorDataGranularity | null;
  queryFilter?: string | null;
}

export type CodeConfig = ManagedCodeConfig | CustomCodeConfig;

/** A built-in LLM-as-a-judge evaluator template. */
export interface EvaluatorTemplate {
  columnName: string;
  displayName: string;
  template: string;
  rails: string[];
  classificationChoices: Record<string, number>;
  direction: EvaluatorDirection;
  dataGranularity: EvaluatorDataGranularity | null;
}

export interface Evaluator {
  id: string;
  name: string;
  description?: string | null;
  type: EvaluatorType;
  spaceId: string;
  createdAt: Date;
  updatedAt: Date;
  createdByUserId: string | null;
}

/** Common fields shared by all evaluator versions. */
interface EvaluatorVersionBase {
  id: string;
  evaluatorId: string;
  commitHash: string;
  /** Null for evaluators migrated from before commit messages were tracked. */
  commitMessage: string | null;
  createdAt: Date;
  createdByUserId: string | null;
}

export interface EvaluatorVersionTemplate extends EvaluatorVersionBase {
  type: "TEMPLATE";
  templateConfig: TemplateConfig;
}

export interface EvaluatorVersionCode extends EvaluatorVersionBase {
  type: "CODE";
  codeConfig: CodeConfig;
}

/**
 * Harness versions expose only common version metadata; the harness
 * configuration is not yet accessible via the REST API.
 */
export interface EvaluatorVersionHarness extends EvaluatorVersionBase {
  type: "HARNESS";
}

/** Remote evaluator config referencing an EVALUATOR integration by ID. */
export interface RemoteConfig {
  integrationId?: string;
}

export interface EvaluatorVersionRemote extends EvaluatorVersionBase {
  type: "REMOTE";
  /** The remote configuration for this version. */
  remoteConfig: RemoteConfig;
}

export type DecisionJudgeQuestion =
  | {
      type: "BOOLEAN";
      name: string;
      instructions: string;
      criteria?: { trueMeans?: string; falseMeans?: string };
      /**
       * The answer is `true` when the model's probability of `true` is at
       * least this value. Between 0 and 1, exclusive. Absent from self-hosted
       * versions that predate thresholds, which score at `0.5`.
       */
      threshold?: number;
    }
  | {
      type: "CHOICE";
      name: string;
      instructions: string;
      /** Option label to a description of when the option applies. */
      criteria: { options: Record<string, string> };
    }
  | {
      type: "SCORE";
      name: string;
      instructions: string;
      /** Level descriptions, from the lowest level to the highest level. */
      criteria: { levels: string[] };
      direction?: EvaluatorDirection;
    };

export interface DecisionJudgeConfig {
  aiIntegrationId: string;
  modelName: string;
  stateTemplate: string;
  questions: DecisionJudgeQuestion[];
  /** Always `SPAN`: Decision Judge evaluators run on spans only. */
  dataGranularity: EvaluatorDataGranularity;
}

/**
 * One question of a Decision Judge evaluator in a write request. `type`
 * selects the shape of `criteria`:
 * - `BOOLEAN` — optional `trueMeans` / `falseMeans`, plus an optional
 *   `threshold` between 0 and 1, exclusive (defaults to `0.5`).
 * - `CHOICE` — `options`, 2 to 255 labels mapped to when each applies.
 * - `SCORE` — `levels`, 2 to 10 descriptions from lowest to highest, plus an
 *   optional `direction` (defaults to `MAXIMIZE`).
 */
export type DecisionJudgeQuestionInput = DecisionJudgeQuestion;

/**
 * Configuration of a Decision Judge evaluator version in a write request.
 * Decision Judge evaluators run on spans only; each question writes its own
 * result, named `eval.<evaluator name> <question name>.label` and `.score`.
 */
export interface DecisionJudgeConfigInput {
  /**
   * ID of the AI integration that runs the evaluator. Its provider must
   * support Decision Judge, and it must be available in the space.
   */
  aiIntegrationId: string;
  /** A Decision Judge model of the integration's provider, e.g. `gpt-6-luna`. */
  modelName: string;
  /** State sent to the model, with `{variable}` placeholders from span attributes. */
  stateTemplate: string;
  /** Between 1 and 64 questions with unique (case-insensitive) names. */
  questions: DecisionJudgeQuestionInput[];
}

export interface EvaluatorVersionDecisionJudge extends EvaluatorVersionBase {
  type: "DECISION_JUDGE";
  decisionJudgeConfig: DecisionJudgeConfig;
}

export type EvaluatorVersion =
  | EvaluatorVersionTemplate
  | EvaluatorVersionCode
  | EvaluatorVersionHarness
  | EvaluatorVersionRemote
  | EvaluatorVersionDecisionJudge;

export interface EvaluatorWithVersion extends Evaluator {
  version: EvaluatorVersion;
}

export type CreateTemplateEvaluatorInput = {
  name: string;
  description?: string;
  space: string;
  commitMessage: string;
  templateConfig: TemplateConfigInput;
};

export type CreateCodeEvaluatorInput = {
  name: string;
  description?: string;
  space: string;
  commitMessage: string;
  codeConfig: CodeConfig;
};

export type UpdateEvaluatorInput =
  | { name: string; description?: string | null }
  | { name?: string; description: string | null };

export type CreateTemplateEvaluatorVersionInput = {
  evaluator: string;
  space?: string;
  commitMessage: string;
  templateConfig: TemplateConfigInput;
};

export type CreateCodeEvaluatorVersionInput = {
  evaluator: string;
  space?: string;
  commitMessage: string;
  codeConfig: CodeConfig;
};

export type CreateRemoteEvaluatorInput = {
  name: string;
  description?: string;
  space: string;
  integrationId: string;
  commitMessage: string;
};

export type CreateRemoteEvaluatorVersionInput = {
  evaluator: string;
  space?: string;
  integrationId: string;
  commitMessage: string;
};

export type CreateDecisionJudgeEvaluatorInput = {
  name: string;
  description?: string;
  space: string;
  commitMessage: string;
  decisionJudgeConfig: DecisionJudgeConfigInput;
};

export type CreateDecisionJudgeEvaluatorVersionInput = {
  evaluator: string;
  space?: string;
  commitMessage: string;
  decisionJudgeConfig: DecisionJudgeConfigInput;
};
