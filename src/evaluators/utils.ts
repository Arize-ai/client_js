import {
  CodeConfig,
  DecisionJudgeConfig,
  DecisionJudgeConfigInput,
  DecisionJudgeQuestion,
  DecisionJudgeQuestionInput,
  Evaluator,
  EvaluatorLlmConfig,
  EvaluatorTemplate,
  EvaluatorVersion,
  EvaluatorVersionRemote,
  EvaluatorWithVersion,
  ManagedCodeConfig,
  StaticParam,
  TemplateConfig,
  TemplateConfigInput,
} from "../types";
import {
  RawCodeConfig,
  RawCustomCodeConfig,
  RawDecisionJudgeConfig,
  RawDecisionJudgeConfigInput,
  RawDecisionJudgeQuestion,
  RawDecisionJudgeQuestionInput,
  RawEvaluator,
  RawEvaluatorLlmConfig,
  RawEvaluatorTemplate,
  RawEvaluatorVersion,
  RawEvaluatorWithVersion,
  RawManagedCodeConfig,
  RawStaticParam,
  RawTemplateConfig,
  RawTemplateConfigInput,
} from "../types/internal";

export function templateConfigToRaw(
  config: TemplateConfigInput,
): RawTemplateConfigInput {
  // The input type requires classificationChoices, but guard at runtime too:
  // untyped JavaScript callers can still pass a read-back TemplateConfig (whose
  // choices are nullable), and an empty map would serialize as `{}` and be
  // rejected by the server.
  if (
    config.classificationChoices == null ||
    Object.keys(config.classificationChoices).length === 0
  ) {
    throw new Error(
      "classificationChoices is required for template evaluators and must be non-empty — provide a map of choice label to numeric score (e.g. { relevant: 1, irrelevant: 0 }).",
    );
  }
  return {
    name: config.name,
    template: config.template,
    include_explanations: config.includeExplanations,
    use_function_calling: config.useFunctionCalling,
    classification_choices: config.classificationChoices,
    direction: config.direction ?? undefined,
    data_granularity: config.dataGranularity ?? undefined,
    llm_config: {
      ai_integration_id: config.llmConfig.aiIntegrationId,
      model_name: config.llmConfig.modelName,
      invocation_parameters: config.llmConfig.invocationParameters,
      provider_parameters: config.llmConfig.providerParameters,
    },
  };
}

function decisionJudgeQuestionToRaw(
  question: DecisionJudgeQuestionInput,
): RawDecisionJudgeQuestionInput {
  switch (question.type) {
    case "BOOLEAN":
      return {
        type: "BOOLEAN",
        name: question.name,
        instructions: question.instructions,
        criteria:
          question.criteria != null
            ? {
                true_means: question.criteria.trueMeans,
                false_means: question.criteria.falseMeans,
              }
            : undefined,
        threshold: question.threshold,
      };
    case "CHOICE":
      return {
        type: "CHOICE",
        name: question.name,
        instructions: question.instructions,
        criteria: { options: question.criteria.options },
      };
    case "SCORE":
      return {
        type: "SCORE",
        name: question.name,
        instructions: question.instructions,
        criteria: { levels: question.criteria.levels },
        direction: question.direction,
      };
  }
}

export function decisionJudgeConfigToRaw(
  config: DecisionJudgeConfigInput,
): RawDecisionJudgeConfigInput {
  return {
    ai_integration_id: config.aiIntegrationId,
    model_name: config.modelName,
    state_template: config.stateTemplate,
    questions: config.questions.map(decisionJudgeQuestionToRaw),
  };
}

export function codeConfigToRaw(config: CodeConfig): RawCodeConfig {
  const base = {
    name: config.name,
    variables: config.variables,
    static_params: config.staticParams?.map(
      (p): RawStaticParam => ({
        name: p.name,
        type: p.type,
        default_value: p.defaultValue,
      }),
    ),
    data_granularity: config.dataGranularity,
    query_filter: config.queryFilter,
  };
  if (config.type === "MANAGED") {
    const raw: RawManagedCodeConfig = {
      ...base,
      type: "MANAGED",
      managed_evaluator: config.managedEvaluator,
    };
    return raw;
  }
  const raw: RawCustomCodeConfig = {
    ...base,
    type: "CUSTOM",
    code: config.code,
    imports: config.imports,
  };
  return raw;
}

export function transformEvaluatorLlmConfig(
  raw: RawEvaluatorLlmConfig,
): EvaluatorLlmConfig {
  return {
    aiIntegrationId: raw.ai_integration_id,
    modelName: raw.model_name,
    invocationParameters: raw.invocation_parameters,
    providerParameters: raw.provider_parameters,
  };
}

export function transformTemplateConfig(
  raw: RawTemplateConfig,
): TemplateConfig {
  return {
    name: raw.name,
    template: raw.template,
    includeExplanations: raw.include_explanations,
    useFunctionCalling: raw.use_function_calling ?? false,
    classificationChoices: raw.classification_choices,
    direction: raw.direction,
    dataGranularity: raw.data_granularity,
    llmConfig: transformEvaluatorLlmConfig(raw.llm_config),
  };
}

function transformStaticParam(raw: RawStaticParam): StaticParam {
  switch (raw.type) {
    case "STRING_ARRAY":
      return {
        name: raw.name,
        type: "STRING_ARRAY",
        defaultValue: raw.default_value as string[],
      };
    case "STRING":
      return {
        name: raw.name,
        type: "STRING",
        defaultValue: raw.default_value as string,
      };
    case "REGEX":
      return {
        name: raw.name,
        type: "REGEX",
        defaultValue: raw.default_value as string,
      };
  }
}

function transformCodeConfig(raw: RawCodeConfig): CodeConfig {
  const staticParams = raw.static_params?.map(transformStaticParam);
  const base = {
    name: raw.name,
    variables: raw.variables,
    staticParams: staticParams?.length ? staticParams : undefined,
    dataGranularity: raw.data_granularity,
    queryFilter: raw.query_filter,
  };
  if (raw.type === "MANAGED") {
    const managed: ManagedCodeConfig = {
      ...base,
      type: "MANAGED",
      managedEvaluator: raw.managed_evaluator,
    };
    return managed;
  }
  return {
    ...base,
    type: "CUSTOM",
    code: raw.code,
    imports: raw.imports,
  };
}

function transformDecisionJudgeQuestion(
  raw: RawDecisionJudgeQuestion,
): DecisionJudgeQuestion {
  switch (raw.type) {
    case "BOOLEAN":
      return {
        type: "BOOLEAN",
        name: raw.name,
        instructions: raw.instructions,
        criteria:
          raw.criteria != null
            ? {
                trueMeans: raw.criteria.true_means,
                falseMeans: raw.criteria.false_means,
              }
            : undefined,
        threshold: raw.threshold,
      };
    case "CHOICE":
      return {
        type: "CHOICE",
        name: raw.name,
        instructions: raw.instructions,
        criteria: { options: raw.criteria.options },
      };
    case "SCORE":
      return {
        type: "SCORE",
        name: raw.name,
        instructions: raw.instructions,
        criteria: { levels: raw.criteria.levels },
        direction: raw.direction,
      };
  }
}

function transformDecisionJudgeConfig(
  raw: RawDecisionJudgeConfig,
): DecisionJudgeConfig {
  return {
    aiIntegrationId: raw.ai_integration_id,
    modelName: raw.model_name,
    stateTemplate: raw.state_template,
    questions: raw.questions.map(transformDecisionJudgeQuestion),
    dataGranularity: raw.data_granularity,
  };
}

export function transformEvaluatorVersion(
  raw: RawEvaluatorVersion,
): EvaluatorVersion {
  const base = {
    id: raw.id,
    evaluatorId: raw.evaluator_id,
    commitHash: raw.commit_hash,
    commitMessage: raw.commit_message,
    createdAt: new Date(raw.created_at),
    createdByUserId: raw.created_by_user_id,
  };

  switch (raw.type) {
    case "CODE":
      return {
        ...base,
        type: "CODE",
        codeConfig: transformCodeConfig(raw.code_config),
      };
    case "TEMPLATE":
      return {
        ...base,
        type: "TEMPLATE",
        templateConfig: transformTemplateConfig(raw.template_config),
      };
    // Harness versions expose only common version metadata.
    case "HARNESS":
      return { ...base, type: "HARNESS" };
    case "REMOTE": {
      const remote: EvaluatorVersionRemote = {
        ...base,
        type: "REMOTE",
        remoteConfig: {
          integrationId: raw.remote_config.integration_id,
        },
      };
      return remote;
    }
    case "DECISION_JUDGE":
      return {
        ...base,
        type: "DECISION_JUDGE",
        decisionJudgeConfig: transformDecisionJudgeConfig(
          raw.decision_judge_config,
        ),
      };
  }
}

export function transformEvaluator(raw: RawEvaluator): Evaluator {
  return {
    id: raw.id,
    name: raw.name,
    description: raw.description,
    type: raw.type,
    spaceId: raw.space_id,
    createdAt: new Date(raw.created_at),
    updatedAt: new Date(raw.updated_at),
    createdByUserId: raw.created_by_user_id,
  };
}

export function transformEvaluatorTemplate(
  raw: RawEvaluatorTemplate,
): EvaluatorTemplate {
  return {
    columnName: raw.column_name,
    displayName: raw.display_name,
    template: raw.template,
    rails: raw.rails,
    classificationChoices: raw.classification_choices,
    direction: raw.direction,
    dataGranularity: raw.data_granularity,
  };
}

export function transformEvaluatorWithVersion(
  raw: RawEvaluatorWithVersion,
): EvaluatorWithVersion {
  return {
    ...transformEvaluator(raw),
    version: transformEvaluatorVersion(raw.version),
  };
}
