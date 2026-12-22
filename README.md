<p align="center">
  <a href="https://arize.com/ax">
    <img src="https://storage.googleapis.com/arize-assets/arize-logo-white.jpg" width="600" />
  </a>
  <br/>
  <a target="_blank" href="https://www.npmjs.com/package/@arizeai/ax-client">
    <img src="https://img.shields.io/npm/v/@arizeai/ax-client?color=blue">
  </a>
  <a target="_blank" href="https://www.npmjs.com/package/@arizeai/ax-client">
    <img src="https://img.shields.io/node/v/@arizeai/ax-client">
  </a>
  <a target="_blank" href="https://arize-ai.slack.com/join/shared_invite/zt-2w57bhem8-hq24MB6u7yE_ZF_ilOYSBw#/shared-invite/email">
    <img src="https://img.shields.io/badge/slack-@arize-blue.svg?logo=slack">
  </a>
</p>

---

# Overview

`@arizeai/ax-client` is a TypeScript client for the Arize AX REST API. It is still under active development and is subject to change.

Arize is an AI engineering platform. It helps engineers develop, evaluate, and observe AI applications and agents.

Arize has both Enterprise and OSS products to support this goal:

- [Arize AX](https://arize.com/) — an enterprise AI engineering platform from development to production, with an embedded AI Copilot
- [Phoenix](https://github.com/Arize-ai/phoenix) — a lightweight, open-source project for tracing, prompt engineering, and evaluation
- [OpenInference](https://github.com/Arize-ai/openinference) — an open-source instrumentation package to trace LLM applications across models and frameworks

# Key Features

- [**_Tracing_**](https://arize.com/docs/ax/instrument/what-are-traces) - Trace your LLM application's runtime using OpenTelemetry-based instrumentation.
- [**_Evaluation_**](https://arize.com/docs/ax/get-started/get-started-evaluations) - Leverage LLMs to benchmark your application's performance using response and retrieval evals.
- [**_Datasets_**](https://arize.com/docs/ax/improve/build-a-dataset) - Create versioned datasets of examples for experimentation, evaluation, and fine-tuning.
- [**_Experiments_**](https://arize.com/docs/ax/improve/set-up-an-experiment) - Track and evaluate changes to prompts, LLMs, and retrieval.
- [**_Playground_**](https://arize.com/docs/ax/concepts/prompts/prompt-playground)- Optimize prompts, compare models, adjust parameters, and replay traced LLM calls.
- [**_Prompt Management_**](https://arize.com/docs/ax/concepts/prompts/prompt-hub)- Manage and test prompt changes systematically using version control, tagging, and experimentation.

# Table of Contents <!-- omit in toc -->

- [Overview](#overview)
- [Key Features](#key-features)
- [Installation](#installation)
- [Configuration](#configuration)
  - [Client certificates (mTLS)](#client-certificates-mtls)
- [Datasets](#datasets)
  - [Listing datasets](#listing-datasets)
  - [Creating a dataset](#creating-a-dataset)
  - [Getting a dataset](#getting-a-dataset)
  - [Updating a dataset](#updating-a-dataset)
  - [Deleting a dataset](#deleting-a-dataset)
  - [Listing dataset examples](#listing-dataset-examples)
  - [Appending dataset examples](#appending-dataset-examples)
  - [Updating dataset examples](#updating-dataset-examples)
  - [Annotating dataset examples](#annotating-dataset-examples)
  - [Deleting dataset examples](#deleting-dataset-examples)
- [Experiments](#experiments)
  - [Listing experiments](#listing-experiments)
  - [Creating an experiment](#creating-an-experiment)
  - [Getting an experiment](#getting-an-experiment)
  - [Deleting an experiment](#deleting-an-experiment)
  - [Listing experiment runs](#listing-experiment-runs)
  - [Appending experiment runs](#appending-experiment-runs)
  - [Annotating experiment runs](#annotating-experiment-runs)
- [Prompts](#prompts)
  - [Creating a prompt](#creating-a-prompt)
  - [Getting a prompt](#getting-a-prompt)
  - [Listing prompts](#listing-prompts)
  - [Updating a prompt](#updating-a-prompt)
  - [Deleting a prompt](#deleting-a-prompt)
  - [Prompt versions](#prompt-versions)
  - [Prompt labels](#prompt-labels)
- [Evaluators](#evaluators)
  - [Listing evaluators](#listing-evaluators)
  - [Listing evaluator templates](#listing-evaluator-templates)
  - [Creating a template evaluator](#creating-a-template-evaluator)
  - [Creating a code evaluator](#creating-a-code-evaluator)
  - [Creating a remote evaluator](#creating-a-remote-evaluator)
  - [Creating a Decision Judge evaluator](#creating-a-decision-judge-evaluator)
  - [Getting an evaluator](#getting-an-evaluator)
  - [Updating an evaluator](#updating-an-evaluator)
  - [Deleting an evaluator](#deleting-an-evaluator)
  - [Evaluator versions](#evaluator-versions)
  - [Creating a Decision Judge evaluator version](#creating-a-decision-judge-evaluator-version)
  - [Deleting evaluator versions](#deleting-evaluator-versions)
- [Tasks](#tasks)
  - [Listing tasks](#listing-tasks)
  - [Creating an evaluation task](#creating-an-evaluation-task)
  - [Creating a Decision Judge evaluation task](#creating-a-decision-judge-evaluation-task)
  - [Creating a run-experiment task](#creating-a-run-experiment-task)
  - [Getting a task](#getting-a-task)
  - [Updating and deleting a task](#updating-and-deleting-a-task)
  - [Triggering and monitoring task runs](#triggering-and-monitoring-task-runs)
- [Spans](#spans)
  - [Listing spans](#listing-spans)
    - [Column projection](#column-projection)
  - [Annotating spans](#annotating-spans)
  - [Deleting spans by ID](#deleting-spans-by-id)
  - [Deleting spans by time range](#deleting-spans-by-time-range)
- [Traces](#traces)
  - [Listing traces](#listing-traces)
- [Alignment](#alignment)
  - [Listing alignment tasks](#listing-alignment-tasks)
  - [Creating an alignment task](#creating-an-alignment-task)
  - [Getting an alignment task](#getting-an-alignment-task)
  - [Creating an alignment run](#creating-an-alignment-run)
  - [Listing alignment runs](#listing-alignment-runs)
- [Annotation Configs](#annotation-configs)
  - [Listing annotation configs](#listing-annotation-configs)
  - [Creating an annotation config](#creating-an-annotation-config)
  - [Getting an annotation config](#getting-an-annotation-config)
  - [Updating an annotation config](#updating-an-annotation-config)
  - [Deleting an annotation config](#deleting-an-annotation-config)
- [Annotation Queues](#annotation-queues)
  - [Listing annotation queues](#listing-annotation-queues)
  - [Creating an annotation queue](#creating-an-annotation-queue)
  - [Getting, updating, and deleting a queue](#getting-updating-and-deleting-a-queue)
  - [Managing queue records](#managing-queue-records)
- [Integrations](#integrations)
  - [Listing integrations](#listing-integrations)
  - [Creating an integration](#creating-an-integration)
  - [Creating a Decision Judge integration](#creating-a-decision-judge-integration)
  - [Getting an integration](#getting-an-integration)
  - [Testing a saved LLM integration](#testing-a-saved-llm-integration)
  - [Updating an integration](#updating-an-integration)
  - [Deleting an integration](#deleting-an-integration)
- [Projects](#projects)
  - [Creating a project](#creating-a-project)
  - [Getting a project](#getting-a-project)
  - [Listing projects](#listing-projects)
  - [Updating a project](#updating-a-project)
  - [Deleting a project](#deleting-a-project)
- [API Keys](#api-keys)
  - [Creating an API key](#creating-an-api-key)
  - [Listing API keys](#listing-api-keys)
  - [Revoking an API key](#revoking-an-api-key)
  - [Refreshing an API key](#refreshing-an-api-key)
- [Roles](#roles)
  - [Creating a role](#creating-a-role)
  - [Listing roles](#listing-roles)
  - [Getting a role](#getting-a-role)
  - [Updating a role](#updating-a-role)
  - [Deleting a role](#deleting-a-role)
- [Role bindings](#role-bindings)
  - [Creating a role binding](#creating-a-role-binding)
  - [Listing role bindings](#listing-role-bindings)
  - [Getting a role binding](#getting-a-role-binding)
  - [Updating a role binding](#updating-a-role-binding)
  - [Deleting a role binding](#deleting-a-role-binding)
- [Resource restrictions](#resource-restrictions)
- [Organizations](#organizations)
  - [Listing organizations](#listing-organizations)
  - [Getting an organization](#getting-an-organization)
  - [Creating an organization](#creating-an-organization)
  - [Updating an organization](#updating-an-organization)
  - [Deleting an organization](#deleting-an-organization)
- [Organization memberships](#organization-memberships)
  - [Adding a user to an organization](#adding-a-user-to-an-organization)
  - [Removing a user from an organization](#removing-a-user-from-an-organization)
- [Users](#users)
  - [Listing users](#listing-users)
  - [Getting a user](#getting-a-user)
  - [Creating a user](#creating-a-user)
  - [Updating a user](#updating-a-user)
  - [Deleting a user](#deleting-a-user)
  - [Resending a user invitation](#resending-a-user-invitation)
  - [Resetting a user's password](#resetting-a-users-password)
  - [Bulk deleting users](#bulk-deleting-users)
- [Spaces](#spaces)
  - [Listing spaces](#listing-spaces)
  - [Getting a space](#getting-a-space)
  - [Creating a space](#creating-a-space)
  - [Updating a space](#updating-a-space)
  - [Deleting a space](#deleting-a-space)
- [Space memberships](#space-memberships)
  - [Adding a user to a space](#adding-a-user-to-a-space)
  - [Removing a user from a space](#removing-a-user-from-a-space)
- [Webhooks](#webhooks)
  - [Listing webhooks](#listing-webhooks)
  - [Creating a webhook](#creating-a-webhook)
  - [Getting, updating, testing, and deleting a webhook](#getting-updating-testing-and-deleting-a-webhook)
  - [Listing delivery attempts](#listing-delivery-attempts)
- [Webhook subscriptions](#webhook-subscriptions)
  - [Subscribing a webhook to an event](#subscribing-a-webhook-to-an-event)
  - [Listing, getting, and deleting subscriptions](#listing-getting-and-deleting-subscriptions)
- [REST endpoints](#rest-endpoints)

# Installation

```bash
# or yarn, pnpm, bun, etc.
npm install @arizeai/ax-client
```

# Configuration

The client will automatically read environment variables from your environment, if available.

The following environment variables are used:

- `ARIZE_API_KEY` - The API key to use for authentication.
- `ARIZE_BASE_URL` - The base URL of the Arize AX API.
- `ARIZE_CLIENT_CERT` - Path to a PEM client certificate file (Node.js only).
- `ARIZE_CLIENT_KEY` - Path to the PEM private key file for that certificate (Node.js only).

Alternatively, you can pass configuration options to the client directly,
and they will be prioritized over environment variables and default values.

## Client certificates (mTLS)

If your Arize endpoint sits behind an ingress that requires mutual TLS, give the client a PEM certificate file and its PEM private key file. Set both options, or both environment variables. Setting only one throws an error.

```typescript
import { createClient } from "@arizeai/ax-client";

const client = createClient({
  apiKey: process.env.ARIZE_API_KEY,
  baseUrl: "https://api.arize.example.com",
  clientCert: "/etc/arize/client.crt", // or ARIZE_CLIENT_CERT
  clientKey: "/etc/arize/client.key", // or ARIZE_CLIENT_KEY
});
```

- Both values are **file paths**, not PEM content. The certificate file may include the intermediate chain.
- The private key must be unencrypted. Encrypted keys throw an error.
- The client emits a Node.js warning if the key file is accessible by group or others. Use `chmod 600`.
- Node.js only. In a browser build, setting a client certificate throws, because browsers manage client certificates themselves. Bun and Deno are not supported.
- To trust a private CA for the server certificate, set `NODE_EXTRA_CA_CERTS`.
- Requests that present a client certificate do not use `HTTPS_PROXY`, `HTTP_PROXY` or `NO_PROXY`.
- The base URL must be `https://`. With an `http://` base URL, `createClient` throws.

# Datasets

The `@arizeai/ax-client` package allows you to create and manage datasets and their examples.

## Listing datasets

```typescript
import { listDatasets } from "@arizeai/ax-client";

const datasets = await listDatasets({ space: "my-space" });
console.log(datasets);
```

## Creating a dataset

Create a dataset by providing a space (name or ID), name, and array of examples (each containing at least one property).

```typescript
import { createDataset } from "@arizeai/ax-client";

const dataset = await createDataset({
  name: "my-dataset",
  space: "my-space",
  examples: [{ question: "What is 2+2?", answer: "4", topic: "math" }],
});
```

## Getting a dataset

```typescript
import { getDataset } from "@arizeai/ax-client";

const dataset = await getDataset({ dataset: "my-dataset", space: "my-space" });
console.log(dataset);
```

## Updating a dataset

```typescript
import { updateDataset } from "@arizeai/ax-client";

const dataset = await updateDataset({
  dataset: "my-dataset",
  space: "my-space",
  name: "my-renamed-dataset",
});
```

## Deleting a dataset

```typescript
import { deleteDataset } from "@arizeai/ax-client";

await deleteDataset({ dataset: "my-dataset", space: "my-space" });
```

## Listing dataset examples

Lists the examples of a dataset. `filter` is an optional SQL-like expression
for more complex queries.

```typescript
import { listDatasetExamples } from "@arizeai/ax-client";

const examples = await listDatasetExamples({
  dataset: "my-dataset",
  space: "my-space",
});
console.log(examples);

const filtered = await listDatasetExamples({
  dataset: "my-dataset",
  space: "my-space",
  filter: "question = 'What is 2+2?'",
});
console.log(filtered);
```

## Appending dataset examples

```typescript
import { appendExamples } from "@arizeai/ax-client";

const result = await appendExamples({
  dataset: "my-dataset",
  space: "my-space",
  examples: [{ question: "What is 2+2?", answer: "4", topic: "math" }],
});
console.log(result.exampleIds); // IDs of the inserted examples
```

## Updating dataset examples

Updating examples creates a new version of the dataset.

```typescript
import { updateExamples } from "@arizeai/ax-client";

const dataset = await updateExamples({
  dataset: "my-dataset",
  space: "my-space",
  examples: [{ id: "your_example_id", question: "What is 2+2?", answer: "4" }],
  newVersionName: "your_new_version_name",
});
```

## Annotating dataset examples

```typescript
import { annotateDatasetExamples } from "@arizeai/ax-client";

await annotateDatasetExamples({
  space: "my-space",
  dataset: "my-dataset",
  annotations: [
    {
      recordId: "example_id_abc123",
      values: [
        { name: "quality", score: 0.9 },
        { name: "topic", label: "science" },
      ],
    },
  ],
});
```

## Deleting dataset examples

Examples are removed in place from the given version; no new version is created. The delete is partial-tolerant and idempotent — the result reports which IDs were deleted and which were not.

```typescript
import { deleteDatasetExamples } from "@arizeai/ax-client";

const result = await deleteDatasetExamples({
  dataset: "my-dataset",
  space: "my-space",
  datasetVersionId: "your_dataset_version_id",
  examples: ["example_id_1", "example_id_2"],
});
console.log(
  result.completed,
  result.deletedExampleIds,
  result.notDeletedExampleIds,
);
```

# Experiments

The `@arizeai/ax-client` package allows you to create and manage experiments and their runs.

## Listing experiments

```typescript
import { listExperiments } from "@arizeai/ax-client";

const experiments = await listExperiments({
  dataset: "my-dataset",
  space: "my-space",
});
console.log(experiments);
```

## Creating an experiment

```typescript
import { createExperiment } from "@arizeai/ax-client";

const experiment = await createExperiment({
  experimentName: "my-experiment",
  dataset: "my-dataset",
  space: "my-space",
  experimentRuns: [],
});
console.log(experiment);
```

## Getting an experiment

```typescript
import { getExperiment } from "@arizeai/ax-client";

// Using names
const experiment = await getExperiment({
  experiment: "my-experiment",
  dataset: "my-dataset",
  space: "my-space",
});

// Using an ID directly
const byId = await getExperiment({ experiment: "your_experiment_id" });
```

## Deleting an experiment

```typescript
import { deleteExperiment } from "@arizeai/ax-client";

await deleteExperiment({
  experiment: "my-experiment",
  dataset: "my-dataset",
  space: "my-space",
});
```

## Listing experiment runs

List experiment runs by providing an experiment name or ID (space and dataset context are required when using names), optionally narrowed by an SQL-like `filter` over run columns, evaluations (`eval.<name>.score`), and annotations (`annotation.<name>.*`). Runs are returned in stable ID ascending order — pass `pagination.nextCursor` back as `cursor` to fetch the next page, keeping the filter unchanged while paging.

```typescript
import { listExperimentRuns } from "@arizeai/ax-client";

const experimentRuns = await listExperimentRuns({
  experiment: "my-experiment",
  dataset: "my-dataset",
  space: "my-space",
});

const filtered = await listExperimentRuns({
  experiment: "my-experiment",
  dataset: "my-dataset",
  space: "my-space",
  filter: "eval.quality.score < 0.5",
  limit: 50,
});
console.log(filtered.data);
```

## Appending experiment runs

Append between 1 and 1000 new runs to an existing experiment. Each run must include `exampleId` (the ID of an example from the experiment's dataset) and `output`. The response includes the updated experiment and the generated run IDs in input order.

```typescript
import { appendExperimentRuns } from "@arizeai/ax-client";

const result = await appendExperimentRuns({
  space: "my-space",
  dataset: "my-dataset",
  experiment: "my-experiment",
  experimentRuns: [{ exampleId: "ex_abc123", output: "The answer is 42" }],
});
console.log(result.runIds); // IDs of the appended runs
```

## Annotating experiment runs

```typescript
import { annotateExperimentRuns } from "@arizeai/ax-client";

await annotateExperimentRuns({
  space: "my-space",
  dataset: "my-dataset",
  experiment: "my-experiment",
  annotations: [
    {
      recordId: "run_id_abc123",
      values: [
        { name: "accuracy", label: "correct", score: 1.0 },
        { name: "notes", text: "Well-structured output" },
      ],
    },
  ],
});
```

# Prompts

The `@arizeai/ax-client` package allows you to create and manage prompts, their versions, and labels.

## Creating a prompt

A prompt is created together with its initial version.

```typescript
import { createPrompt } from "@arizeai/ax-client";

const prompt = await createPrompt({
  space: "my-space",
  name: "customer-support",
  description: "A prompt for customer support interactions",
  version: {
    commitMessage: "Initial version",
    inputVariableFormat: "F_STRING",
    provider: "OPEN_AI",
    model: "gpt-4",
    messages: [
      { role: "SYSTEM", content: "You are a helpful assistant." },
      { role: "USER", content: "Hello, {name}!" },
    ],
  },
});
```

## Getting a prompt

By default the latest version is returned. Pass `versionId` or `label` to resolve a specific version instead.

```typescript
import { getPrompt } from "@arizeai/ax-client";

// Latest version
const prompt = await getPrompt({
  prompt: "customer-support",
  space: "my-space",
});

// Version tagged with the "production" label
const productionPrompt = await getPrompt({
  prompt: "customer-support",
  space: "my-space",
  label: "production",
});
```

## Listing prompts

```typescript
import { listPrompts } from "@arizeai/ax-client";

const { data, pagination } = await listPrompts({ space: "my-space" });
console.log(data.map((p) => p.name));
```

## Updating a prompt

```typescript
import { updatePrompt } from "@arizeai/ax-client";

const updated = await updatePrompt({
  prompt: "customer-support",
  space: "my-space",
  description: "Updated description for the prompt",
});
```

## Deleting a prompt

```typescript
import { deletePrompt } from "@arizeai/ax-client";

await deletePrompt({ prompt: "customer-support", space: "my-space" });
```

## Prompt versions

You can list all versions of a prompt, retrieve a specific version by its ID, and create new versions.

```typescript
import {
  listPromptVersions,
  getPromptVersion,
  createPromptVersion,
} from "@arizeai/ax-client";

// List versions
const { data: versions } = await listPromptVersions({
  prompt: "customer-support",
  space: "my-space",
});

// Get a specific version by its ID (pure ID, no name resolution)
const version = await getPromptVersion({ versionId: "your-version-id" });

// Create a new version
const newVersion = await createPromptVersion({
  prompt: "customer-support",
  space: "my-space",
  commitMessage: "Updated system prompt",
  inputVariableFormat: "F_STRING",
  provider: "OPEN_AI",
  model: "gpt-4",
  messages: [
    { role: "SYSTEM", content: "You are a helpful assistant." },
    { role: "USER", content: "Hello, {name}!" },
  ],
});
```

## Prompt labels

Labels let you tag a specific prompt version with a named alias (e.g. `"production"`, `"staging"`).

```typescript
import {
  getPromptVersionByLabel,
  setPromptVersionLabels,
  deletePromptVersionLabel,
} from "@arizeai/ax-client";

// Resolve the version a label currently points to
const version = await getPromptVersionByLabel({
  prompt: "customer-support",
  space: "my-space",
  labelName: "production",
});

// Set labels on a version (replaces all existing labels)
const { labels } = await setPromptVersionLabels({
  versionId: "your-version-id",
  labels: ["production", "staging"],
});

// Remove a single label from a version
await deletePromptVersionLabel({
  versionId: "your-version-id",
  labelName: "staging",
});
```

# Evaluators

The `@arizeai/ax-client` package allows you to create and manage LLM-as-a-judge (template), code, remote, and Decision Judge evaluators, along with their versions.

## Listing evaluators

```typescript
import { listEvaluators } from "@arizeai/ax-client";

const evaluators = await listEvaluators({ space: "my-space" });
console.log(evaluators);
```

Decision Judge evaluators are listed only when you pass `type: "DECISION_JUDGE"`; without `type`, every other type is returned.

```typescript
const judges = await listEvaluators({
  space: "my-space",
  type: "DECISION_JUDGE",
});
```

## Listing evaluator templates

```typescript
import { listEvaluatorTemplates } from "@arizeai/ax-client";

const templates = await listEvaluatorTemplates();
console.log(templates.map((t) => t.columnName));
```

Returns the built-in LLM-as-a-judge catalog. It is not paginated. To create an evaluator from one, map its `columnName` to `templateConfig.name`, and its `template`, `classificationChoices`, `direction`, and `dataGranularity` onto the same-named `templateConfig` fields of `createTemplateEvaluator`. When the template's `dataGranularity` is `null`, pass `"SPAN"` or omit it.

## Creating a template evaluator

```typescript
import { createTemplateEvaluator } from "@arizeai/ax-client";

const evaluator = await createTemplateEvaluator({
  name: "Relevance",
  space: "my-space",
  commitMessage: "Initial version",
  templateConfig: {
    name: "Relevance",
    template:
      "Is the response relevant?\nQuery: {{query}}\nResponse: {{response}}",
    includeExplanations: true,
    useFunctionCalling: true,
    classificationChoices: { relevant: 1, irrelevant: 0 },
    direction: "MAXIMIZE",
    llmConfig: {
      aiIntegrationId: "QUlJbnRlZ3JhdGlvbjphYmMxMjM=",
      modelName: "gpt-4o",
      invocationParameters: { temperature: 0 },
      providerParameters: {},
    },
  },
});
```

## Creating a code evaluator

```typescript
import { createCodeEvaluator } from "@arizeai/ax-client";

const evaluator = await createCodeEvaluator({
  name: "JSON Parseable",
  space: "my-space",
  commitMessage: "Initial version",
  codeConfig: {
    type: "MANAGED",
    name: "json_parseable",
    managedEvaluator: "JSON_PARSEABLE",
    variables: ["output"],
  },
});
```

## Creating a remote evaluator

A remote evaluator calls a customer-hosted HTTP endpoint via an EVALUATOR integration.
Requires an Enterprise account.

```typescript
import { createRemoteEvaluator } from "@arizeai/ax-client";

const evaluator = await createRemoteEvaluator({
  name: "My Remote Eval",
  space: "my-space",
  commitMessage: "Initial version",
  integrationId: "<evaluator-integration-id>",
});
```

## Creating a Decision Judge evaluator

A Decision Judge evaluator asks a set of typed questions about each span and writes one result per question, named `eval.<evaluator name> <question name>.label` and `.score`. It runs on spans only, and Decision Judge must be enabled for the account. `aiIntegrationId` must point at an integration whose provider supports Decision Judge (for example OpenAI with `gpt-6-luna`, or a [Decision Judge integration](#creating-a-decision-judge-integration)).

Each question's `type` selects the shape of its `criteria`:

| Type      | `criteria`                                                 | Notes                                                                                                                                                                      |
| --------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `BOOLEAN` | Optional `trueMeans` and `falseMeans`                      | A yes or no answer. Optional `threshold` between 0 and 1, exclusive: the answer is `true` when the model's probability of `true` is at least this value. Defaults to `0.5` |
| `CHOICE`  | `options`: 2 to 255 labels, each mapped to when it applies | One option from a fixed set                                                                                                                                                |
| `SCORE`   | `levels`: 2 to 10 descriptions, lowest to highest          | Optional `direction`, defaults to `MAXIMIZE`                                                                                                                               |

```typescript
import { createDecisionJudgeEvaluator } from "@arizeai/ax-client";

const evaluator = await createDecisionJudgeEvaluator({
  name: "support reply",
  space: "my-space",
  commitMessage: "Initial version",
  description: "Checks support replies",
  decisionJudgeConfig: {
    aiIntegrationId: "<ai-integration-id>",
    modelName: "gpt-6-luna",
    stateTemplate: '{"input": "{input}", "output": "{output}"}',
    questions: [
      {
        type: "BOOLEAN",
        name: "resolved",
        instructions: "Does the reply resolve the customer's issue?",
        criteria: {
          trueMeans: "The reply fully resolves the issue",
          falseMeans: "The issue is still open after the reply",
        },
      },
      {
        type: "CHOICE",
        name: "tone",
        instructions: "What is the tone of the reply?",
        criteria: {
          options: {
            friendly: "Warm and polite",
            neutral: "Factual with no particular warmth",
            rude: "Dismissive or impolite",
          },
        },
      },
      {
        type: "SCORE",
        name: "helpfulness",
        instructions: "How helpful is the reply?",
        criteria: {
          levels: ["Not helpful", "Somewhat helpful", "Very helpful"],
        },
        direction: "MAXIMIZE",
      },
    ],
  },
});

if (evaluator.version.type === "DECISION_JUDGE") {
  for (const question of evaluator.version.decisionJudgeConfig.questions) {
    console.log(question.type, question.name);
  }
}
```

## Getting an evaluator

```typescript
import { getEvaluator } from "@arizeai/ax-client";

const evaluator = await getEvaluator({
  evaluator: "Relevance",
  space: "my-space",
});
console.log(evaluator);
```

## Updating an evaluator

```typescript
import { updateEvaluator } from "@arizeai/ax-client";

const evaluator = await updateEvaluator({
  evaluator: "Relevance",
  space: "my-space",
  name: "Updated Evaluator Name",
});
```

## Deleting an evaluator

```typescript
import { deleteEvaluator } from "@arizeai/ax-client";

await deleteEvaluator({ evaluator: "Relevance", space: "my-space" });
```

## Evaluator versions

You can list all versions of an evaluator, retrieve a specific version by its ID, and create new versions.

```typescript
import {
  listEvaluatorVersions,
  getEvaluatorVersion,
  createTemplateEvaluatorVersion,
} from "@arizeai/ax-client";

// List versions
const versions = await listEvaluatorVersions({
  evaluator: "Relevance",
  space: "my-space",
});

// Get a specific version by its ID
const version = await getEvaluatorVersion({ versionId: "your-version-id" });

// Create a new template version (use createCodeEvaluatorVersion for code evaluators,
// or createRemoteEvaluatorVersion for remote evaluators)
const newVersion = await createTemplateEvaluatorVersion({
  evaluator: "Relevance",
  space: "my-space",
  commitMessage: "Updated prompt template",
  templateConfig: {
    name: "Relevance",
    template: "Rate the relevance.\nQuery: {{query}}\nResponse: {{response}}",
    includeExplanations: true,
    useFunctionCalling: true,
    classificationChoices: { relevant: 1, irrelevant: 0 },
    direction: "MAXIMIZE",
    llmConfig: {
      aiIntegrationId: "QUlJbnRlZ3JhdGlvbjphYmMxMjM=",
      modelName: "gpt-4o",
      invocationParameters: { temperature: 0 },
      providerParameters: {},
    },
  },
});

// Create a new remote version (switches to a different EVALUATOR integration)
import { createRemoteEvaluatorVersion } from "@arizeai/ax-client";

const remoteVersion = await createRemoteEvaluatorVersion({
  evaluator: "My Remote Eval",
  space: "my-space",
  commitMessage: "Switch endpoint",
  integrationId: "<evaluator-integration-id>",
});
```

## Creating a Decision Judge evaluator version

A new Decision Judge version replaces the whole configuration, so pass every question the version should ask. A name is looked up among Decision Judge evaluators.

```typescript
import { createDecisionJudgeEvaluatorVersion } from "@arizeai/ax-client";

const version = await createDecisionJudgeEvaluatorVersion({
  evaluator: "support reply",
  space: "my-space",
  commitMessage: "Drop the tone question",
  decisionJudgeConfig: {
    aiIntegrationId: "<ai-integration-id>",
    modelName: "gpt-6-luna",
    stateTemplate: '{"input": "{input}", "output": "{output}"}',
    questions: [
      {
        type: "BOOLEAN",
        name: "resolved",
        instructions: "Does the reply resolve the customer's issue?",
      },
      {
        type: "SCORE",
        name: "helpfulness",
        instructions: "How helpful is the reply?",
        criteria: {
          levels: ["Not helpful", "Somewhat helpful", "Very helpful"],
        },
      },
    ],
  },
});
```

## Deleting evaluator versions

```typescript
import { deleteEvaluatorVersions } from "@arizeai/ax-client";

await deleteEvaluatorVersions({
  evaluator: "Relevance",
  space: "my-space",
  versionIds: ["your_version_id_1", "your_version_id_2"],
});
```

# Tasks

The `@arizeai/ax-client` package allows you to create and manage scheduled or on-demand tasks (server-side evaluations and experiments) and monitor their runs.

> **Tip:** Prefer the narrowly-typed `createEvaluationTask`, `createDecisionJudgeEvaluationTask` and `createRunExperimentTask` helpers shown below. A lower-level `createTask` is also exported if you need to construct a request payload directly.

## Listing tasks

```typescript
import { listTasks } from "@arizeai/ax-client";

const tasks = await listTasks({ space: "my-space", name: "prod" });
console.log(tasks);
```

Without `type`, the list leaves out `RUN_EXPERIMENT` and `DECISION_JUDGE_EVALUATION` tasks. Pass `type: "DECISION_JUDGE_EVALUATION"` to list Decision Judge evaluation tasks. Name lookups in the other task helpers find them either way.

## Creating an evaluation task

Each evaluator is either a span-shape entry (with `columnMappings` / `queryFilter`) or a
trace/session-shape entry (with `queryMappings`). Supply one shape per evaluator; they are
mutually exclusive via the `SpanEvaluatorInput | TraceOrSessionEvaluatorInput` union.

**Span-granularity task:**

```typescript
import { createEvaluationTask } from "@arizeai/ax-client";

const task = await createEvaluationTask({
  name: "Weekly Quality Check",
  type: "TEMPLATE_EVALUATION",
  space: "my-space",
  project: "my-project",
  queryFilter: "span_kind = 'LLM'",
  evaluators: [
    {
      evaluatorId: "your_evaluator_id",
      columnMappings: {
        input: "attributes.input.value",
        output: "attributes.output.value",
      },
    },
  ],
});
```

**Trace/session-granularity task (multi-span query):**

```typescript
const task = await createEvaluationTask({
  name: "Trace Quality Check",
  type: "TEMPLATE_EVALUATION",
  space: "my-space",
  project: "my-project",
  queryFilters: {
    filters: [
      { id: "A", filter: "span_kind = 'LLM'" },
      { id: "B", filter: "span_kind = 'RETRIEVER'" },
    ],
    expression: "A AND B",
  },
  evaluators: [
    {
      evaluatorId: "your_evaluator_id",
      queryMappings: [
        {
          variableName: "input",
          queryIds: ["A"],
          attributePath: "attributes.input.value",
        },
        {
          variableName: "output",
          queryIds: ["B"],
          attributePath: "attributes.output.value",
        },
      ],
    },
  ],
});
```

## Creating a Decision Judge evaluation task

A Decision Judge evaluation task runs [Decision Judge evaluators](#creating-a-decision-judge-evaluator) on the spans of a project or on the experiments of a dataset. Provide exactly one of `project` or `dataset`. A dataset task requires `experimentIds`, and does not accept `isContinuous` or `samplingRate`. Every evaluator must be a Decision Judge evaluator with the span shape, so `queryFilters` is not supported. The server returns 403 when Decision Judge evaluators are not enabled for the account.

```typescript
import {
  createDecisionJudgeEvaluationTask,
  triggerTaskRun,
  waitForTaskRun,
} from "@arizeai/ax-client";

const task = await createDecisionJudgeEvaluationTask({
  name: "Support Reply Judge",
  space: "my-space",
  project: "my-project",
  isContinuous: true,
  samplingRate: 0.5,
  queryFilter: "span_kind = 'LLM'",
  evaluators: [
    {
      evaluatorId: "your_decision_judge_evaluator_id",
      columnMappings: { input: "attributes.input.value" },
    },
  ],
});

const run = await triggerTaskRun({
  task: task.id,
  dataStartTime: new Date("2026-10-01T00:00:00Z"),
  dataEndTime: new Date("2026-10-02T00:00:00Z"),
});
const finalRun = await waitForTaskRun({ runId: run.id });

// Dataset target: evaluate the runs of one or more experiments.
const datasetTask = await createDecisionJudgeEvaluationTask({
  name: "Support Reply Judge (experiments)",
  space: "my-space",
  dataset: "my-dataset",
  experimentIds: ["your_experiment_id"],
  evaluators: [{ evaluatorId: "your_decision_judge_evaluator_id" }],
});
```

`updateTask`, `triggerTaskRun` and the run helpers work on these tasks as on other evaluation tasks. `triggerTaskRun` accepts `experimentIds` only for a dataset task.

## Creating a run-experiment task

```typescript
import { createRunExperimentTask } from "@arizeai/ax-client";

const task = await createRunExperimentTask({
  name: "GPT-4o Baseline Task",
  dataset: "my-dataset",
  space: "my-space",
  runConfiguration: {
    experiment_type: "LLM_GENERATION",
    aiIntegration: "my-openai-integration",
    model_name: "gpt-4o",
    input_variable_format: "F_STRING",
    messages: [
      { role: "SYSTEM", content: "You are a helpful assistant." },
      { role: "USER", content: "Answer: {question}" },
    ],
  },
});
```

## Getting a task

```typescript
import { getTask } from "@arizeai/ax-client";

// By ID
const task = await getTask({ task: "your_task_id" });

// By name (requires space)
const byName = await getTask({ task: "My Task", space: "my-space" });
```

## Updating and deleting a task

```typescript
import { updateTask, deleteTask } from "@arizeai/ax-client";

// Basic update — rename and adjust sampling rate
await updateTask({
  task: "your_task_id",
  name: "Renamed Task",
  samplingRate: 0.5,
});

// Switch to trace/session shape (multi-span query)
await updateTask({
  task: "your_task_id",
  queryFilters: {
    filters: [{ id: "A", filter: "span_kind = 'LLM'" }],
    expression: "A",
  },
  evaluators: [
    {
      evaluatorId: "your_evaluator_id",
      queryMappings: [
        {
          variableName: "input",
          queryIds: ["A"],
          attributePath: "attributes.input.value",
        },
      ],
    },
  ],
});

await deleteTask({ task: "your_task_id" });
```

## Triggering and monitoring task runs

```typescript
import {
  triggerTaskRun,
  waitForTaskRun,
  listTaskRuns,
  getTaskRun,
  cancelTaskRun,
} from "@arizeai/ax-client";

// Trigger a run, then poll until it finishes
const run = await triggerTaskRun({ task: "My Task", space: "my-space" });
const finalRun = await waitForTaskRun({
  runId: run.id,
  pollInterval: 3_000, // poll every 3 seconds
  timeout: 5 * 60_000, // give up after 5 minutes
});
console.log(finalRun.status); // "COMPLETED" | "FAILED" | "CANCELLED" | "PARTIAL_COMPLETED"

// List, inspect, or cancel runs
const { data: runs } = await listTaskRuns({
  task: "My Task",
  space: "my-space",
});
const single = await getTaskRun({ runId: run.id });
await cancelTaskRun({ runId: run.id });
```

# Spans

The `@arizeai/ax-client` package allows you to list, annotate, and delete spans within a project.

## Listing spans

```typescript
import { listSpans } from "@arizeai/ax-client";

// By project ID
const spans = await listSpans({ project: "your_project_id" });

// By project name (requires space)
const byName = await listSpans({ project: "My Project", space: "my-space" });
```

### Column projection

Set `includedColumns` to return only selected columns. Set `excludedColumns`
to omit selected columns, such as a large embedding vector. Do not set both.
Fixed span fields are always returned. Set `truncateStringLength` to shorten
long string values inside each span's `attributes` object. Strings longer
than the limit are cut and end with `…`, which counts toward the limit. Span
IDs, names, status, timestamps, annotations, evaluations, and events are not
truncated.

```typescript
const spans = await listSpans({
  project: "your_project_id",
  excludedColumns: ["attributes.embedding.vectors"],
  truncateStringLength: 200,
});
```

## Annotating spans

`granularity` selects what each `recordId` identifies: a span (`SPAN`, the
default), a trace's root span (`TRACE`), or a session (`SESSION`, written to
the root span of the session's earliest trace). Up to 1000 records may be
annotated per request for `SPAN`/`TRACE`; up to 100 for `SESSION`.

```typescript
import { annotateSpans } from "@arizeai/ax-client";

await annotateSpans({
  space: "my-space",
  project: "my-project",
  annotations: [
    {
      recordId: "c3Bhbl9pZF9hYmMxMjM=", // base64-encoded span ID
      values: [
        { name: "quality", score: 0.9 },
        { name: "topic", label: "science" },
      ],
    },
  ],
});
```

`startTime`/`endTime` bound the lookup window and are both optional: when
omitted, `endTime` defaults to now and `startTime` defaults to 31 days before
that (7 days for `SESSION`). If the record is older than the default window,
pass `startTime` explicitly or the record won't be found.

```typescript
// Session-granularity example
await annotateSpans({
  space: "my-space",
  project: "my-project",
  granularity: "SESSION",
  startTime: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  endTime: new Date(),
  annotations: [
    {
      recordId: "20144", // session ID
      values: [{ name: "quality", label: "good" }],
    },
  ],
});
```

## Deleting spans by ID

`deleteSpansByIds` permanently deletes up to 5000 spans from the last two years
by ID. Spans from the last 30 days are deleted during the call. Older spans are
queued, and a daily background run deletes them; retrying queued IDs does not
speed this up. When `completed` is `true`, each requested ID is in exactly one
of `deletedSpanIds`, `queuedForDeletionSpanIds`, or `notDeletedSpanIds`. If
`completed` is `false`, retry, or send fewer IDs per request. This cannot be
undone.

```typescript
import { deleteSpansByIds } from "@arizeai/ax-client";

// By project name (requires space)
const result = await deleteSpansByIds({
  project: "My Project",
  space: "my-space",
  spanIds: ["a1b2c3d4e5f6a7b8", "f8e7d6c5b4a39281"],
});
```

## Deleting spans by time range

`deleteSpansByTimeRange` permanently deletes every span in whole UTC days. Set
`startTime` and `endTime` to exactly 00:00 UTC. `startTime` is inclusive and
`endTime` is exclusive, so the example below deletes January 1 through
January 7. Days are counted by when Arize received each span, not when it
started, and spans received after the delete are kept. The range cannot
include the last 7 days, and you need permission to delete the project. The
result lists the deleted range in `deletedIntervals`, and its span ID lists are
empty. This cannot be undone.

```typescript
import { deleteSpansByTimeRange } from "@arizeai/ax-client";

const result = await deleteSpansByTimeRange({
  project: "My Project",
  space: "my-space",
  startTime: new Date("2026-01-01T00:00:00Z"),
  endTime: new Date("2026-01-08T00:00:00Z"),
});
```

# Traces

The `@arizeai/ax-client` package allows you to list traces within a project. Each trace carries its full (flat) list of spans plus lightweight roll-up metadata; reconstruct the trace tree client-side using each span's `parentId`.

## Listing traces

```typescript
import { listTraces } from "@arizeai/ax-client";

// By project ID
const { data: traces, pagination } = await listTraces({
  project: "your_project_id",
});

// By project name (requires space), with a filter and time range
const filtered = await listTraces({
  project: "My Project",
  space: "my-space",
  filter: "status_code = 'ERROR'",
  startTime: new Date("2024-01-01T00:00:00Z"),
  endTime: new Date("2024-01-02T00:00:00Z"),
  limit: 50,
});

// Page through results using the opaque cursor
const next = await listTraces({
  project: "your_project_id",
  cursor: pagination.nextCursor,
});
```

The `filter` uses the same SQL-like syntax as `listSpans`, but the semantics are
trace-contains-match: a trace is returned when **any** of its spans matches the
filter (the matching span is usually a child, not the root).

Each response page also has an overall span limit, so a trace's span list can
be incomplete even when `spansTruncated` is `false`. Narrow the time window or
call `listSpans` with a `trace_id` filter to retrieve the trace's spans directly.

# Alignment

The `@arizeai/ax-client` package allows you to measure how closely an evaluator's labels match human annotations on a dataset. An alignment task names the dataset, the judge label column, the annotation column and the alignment function. An alignment run is one score computed with that task for one evaluator version over one dataset version. These functions are in beta and emit a one-time pre-release warning.

## Listing alignment tasks

```typescript
import { listAlignmentTasks } from "@arizeai/ax-client";

const { data: tasks } = await listAlignmentTasks({
  datasetId: "your_dataset_id",
});
```

## Creating an alignment task

Creating a task is an upsert on the (dataset, judge label column, annotation column, alignment function) tuple; the name does not affect identity. Passing a new name for an existing tuple returns the existing task with its original name rather than renaming it.

```typescript
import { createAlignmentTask } from "@arizeai/ax-client";

const task = await createAlignmentTask({
  datasetId: "your_dataset_id",
  name: "Hallucination judge alignment",
  judgeLabelColumn: "eval.hallucination.label",
  annotationColumn: "annotation.hallucination.label",
  alignmentFunction: "EXACT_MATCH", // optional, defaults to EXACT_MATCH
});
```

## Getting an alignment task

```typescript
import { getAlignmentTask } from "@arizeai/ax-client";

const task = await getAlignmentTask({ alignmentTaskId: "your_task_id" });
```

## Creating an alignment run

Scoring is synchronous, so the returned run already carries its `score`.

- A null `score` means no row had both a judge label and a human annotation, so nothing was measured. A null `score` is not the same as 0: 0 means rows were compared and none agreed. Never treat a null `score` as 0.
- Read `score` together with `comparableRowCount`: a high `score` over a small `comparableRowCount` is not meaningful.
- A `FAILED` run always has a null `score`, a null `comparableRowCount` and a `failedReason`. It is still a successfully created run, not a request error, so check `status` on every run.
- Runs are immutable; scoring again creates a new run.
- Scores are comparable only within one alignment task; a different column pair is a different scale.

```typescript
import { createAlignmentRun } from "@arizeai/ax-client";

const run = await createAlignmentRun({
  alignmentTaskId: task.id,
  evaluatorVersionId: "your_evaluator_version_id",
  datasetVersionId: "your_dataset_version_id",
  predictedEntity: {
    id: "your_dataset_version_id",
    entityType: "DATASET_VERSION",
  },
});

if (run.status === "FAILED") {
  console.error(run.failedReason);
} else if (run.score === null) {
  console.log(
    "Nothing to compare: no row had both a judge label and an annotation",
  );
} else {
  console.log(`${run.score} agreement over ${run.comparableRowCount} rows`);
}
```

## Listing alignment runs

Keep `evaluatorId` identical across a pagination sequence: a cursor records only a position, so changing the filter mid-sequence silently returns the new filter's results.

```typescript
import { listAlignmentRuns } from "@arizeai/ax-client";

const { data: runs } = await listAlignmentRuns({
  alignmentTaskId: "your_task_id",
  evaluatorId: "your_evaluator_id", // optional
});
```

# Annotation Configs

The `@arizeai/ax-client` package allows you to create and manage annotation configs, which define the annotations that can be applied to spans and examples.

## Listing annotation configs

```typescript
import { listAnnotationConfigs } from "@arizeai/ax-client";

const annotationConfigs = await listAnnotationConfigs({ space: "my-space" });
console.log(annotationConfigs);
```

## Creating an annotation config

```typescript
import { createAnnotationConfig } from "@arizeai/ax-client";

const annotationConfig = await createAnnotationConfig({
  name: "Accuracy",
  space: "my-space",
  type: "CATEGORICAL",
  values: [
    { label: "accurate", score: 1 },
    { label: "inaccurate", score: 0 },
  ],
  optimizationDirection: "MAXIMIZE",
});
```

## Getting an annotation config

```typescript
import { getAnnotationConfig } from "@arizeai/ax-client";

const annotationConfig = await getAnnotationConfig({
  annotationConfig: "Accuracy",
  space: "my-space",
});
```

## Updating an annotation config

There is a dedicated update function per annotation config type. Each one
must be called with the stored config's type — a config's type is immutable
and cannot be changed. Any fields you omit are left unchanged.

```typescript
import { updateCategoricalAnnotationConfig } from "@arizeai/ax-client";

const annotationConfig = await updateCategoricalAnnotationConfig({
  annotationConfig: "Accuracy",
  space: "my-space",
  name: "Accuracy v2",
  values: [
    { label: "accurate", score: 1 },
    { label: "inaccurate", score: 0 },
  ],
  optimizationDirection: "MAXIMIZE",
});
```

```typescript
import { updateContinuousAnnotationConfig } from "@arizeai/ax-client";

const annotationConfig = await updateContinuousAnnotationConfig({
  annotationConfig: "Accuracy",
  space: "my-space",
  name: "Accuracy v2",
  minimumScore: 0,
  maximumScore: 10,
  optimizationDirection: "MAXIMIZE",
});
```

```typescript
import { updateFreeformAnnotationConfig } from "@arizeai/ax-client";

const annotationConfig = await updateFreeformAnnotationConfig({
  annotationConfig: "Notes",
  space: "my-space",
  name: "Notes v2",
});
```

## Deleting an annotation config

```typescript
import { deleteAnnotationConfig } from "@arizeai/ax-client";

await deleteAnnotationConfig({
  annotationConfig: "Accuracy",
  space: "my-space",
});
```

# Annotation Queues

The `@arizeai/ax-client` package allows you to create and manage annotation queues, add records to them, and annotate or assign those records.

## Listing annotation queues

```typescript
import { listAnnotationQueues } from "@arizeai/ax-client";

const annotationQueues = await listAnnotationQueues({ space: "my-space" });
console.log(annotationQueues);
```

## Creating an annotation queue

```typescript
import { createAnnotationQueue } from "@arizeai/ax-client";

const queue = await createAnnotationQueue({
  name: "Quality Review Queue",
  spaceId: "your_space_id",
  annotationConfigIds: ["ac_abc123"],
  assignmentMethod: "ALL",
});
```

## Getting, updating, and deleting a queue

```typescript
import {
  getAnnotationQueue,
  updateAnnotationQueue,
  deleteAnnotationQueue,
} from "@arizeai/ax-client";

const queue = await getAnnotationQueue({
  annotationQueue: "my_queue",
  space: "my-space",
});
await updateAnnotationQueue({
  annotationQueue: "my_queue",
  space: "my-space",
  name: "Updated Queue Name",
});
await deleteAnnotationQueue({ annotationQueue: "my_queue", space: "my-space" });
```

## Managing queue records

```typescript
import {
  addAnnotationQueueRecords,
  listAnnotationQueueRecords,
  deleteAnnotationQueueRecords,
  annotateAnnotationQueueRecord,
  assignAnnotationQueueRecord,
} from "@arizeai/ax-client";

// Add records to the queue from span and session sources
await addAnnotationQueueRecords({
  annotationQueue: "my_queue",
  space: "my-space",
  recordSources: [
    {
      recordType: "SPAN",
      projectId: "proj_abc123",
      startTime: "2024-01-15T00:00:00Z",
      endTime: "2024-01-15T23:59:59Z",
      spanIds: ["span_abc123"],
    },
    {
      recordType: "SESSION",
      projectId: "proj_abc123",
      startTime: "2024-01-15T00:00:00Z",
      endTime: "2024-01-15T23:59:59Z",
      sessionIds: ["session_abc123"],
    },
  ],
});

// List records
const records = await listAnnotationQueueRecords({
  annotationQueue: "my_queue",
  space: "my-space",
});

// Assign a record to the current user
await assignAnnotationQueueRecord({
  annotationQueue: "my_queue",
  space: "my-space",
  annotationQueueRecordId: "aqr_abc123",
});

// Submit annotations for a record
await annotateAnnotationQueueRecord({
  annotationQueue: "my_queue",
  space: "my-space",
  annotationQueueRecordId: "aqr_abc123",
  annotations: [
    { name: "accuracy", label: "correct", score: 1.0 },
    { name: "quality", text: "Well-structured response" },
  ],
});

// Remove records
await deleteAnnotationQueueRecords({
  annotationQueue: "my_queue",
  space: "my-space",
  recordIds: ["aqr_abc123", "aqr_def456"],
});
```

# Integrations

The stable `/v2/integrations` API supports LLM providers (`LLM`), agent endpoints (`AGENT`), and remote evaluator endpoints (`EVALUATOR`). Agent and evaluator integrations share a name namespace within an account. When getting, updating, or deleting an integration by name, provide its `type`.

> **Note:** `listIntegrations`, `createIntegration`, `getIntegration`, `updateIntegration` and `deleteIntegration` replace the removed `listAiIntegrations`, `createAiIntegration`, `getAiIntegration`, `updateAiIntegration` and `deleteAiIntegration`.

## Listing integrations

`type` is an optional filter. Omit it to list LLM and AGENT integrations. Pass `type: "EVALUATOR"` to list remote evaluator endpoints. Each item carries its `type` discriminator.

```typescript
import { listIntegrations } from "@arizeai/ax-client";

// Only agent integrations
const agents = await listIntegrations({ type: "AGENT", space: "my-space" });

// LLM and AGENT integrations, discriminated by `integration.type`
const all = await listIntegrations({});

// Azure OpenAI and Decision Judge providers require an explicit provider filter
const azureOpenAi = await listIntegrations({ provider: "AZURE_OPEN_AI" });
const cloudflare = await listIntegrations({ provider: "CLOUDFLARE" });
```

## Creating an integration

The `type` field selects the config shape.

```typescript
import { createIntegration } from "@arizeai/ax-client";

// LLM integration
const llm = await createIntegration({
  type: "LLM",
  name: "Production OpenAI",
  config: { provider: "OPEN_AI", apiKey: "sk-..." },
});

// Agent integration
const agent = await createIntegration({
  type: "AGENT",
  name: "My Support Agent",
  config: {
    endpoint: "https://agent.example.com/replay",
    inputSchema: { type: "object", properties: { input: { type: "string" } } },
    requestPresets: [{ name: "default", config: { input: "hello" } }],
  },
});
```

`config.provider` selects the LLM config shape. Secrets are write-only and never returned.

| Provider                                | Required fields                               | Optional fields                                                                                              |
| --------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `OPEN_AI`, `ANTHROPIC`, `GEMINI`        | `apiKey`                                      | `isFunctionCallingEnabled`                                                                                   |
| `AZURE_OPEN_AI`                         | `baseUrl` and at least one model source       | `apiKey`, `headers`, `modelNames`, `isDefaultModelsEnabled`, `isFunctionCallingEnabled`                      |
| `AWS_BEDROCK`                           | `auth`                                        | `modelNames`, `isDefaultModelsEnabled`                                                                       |
| `VERTEX_AI`                             | `projectId`, `location`, `projectAccessLabel` |                                                                                                              |
| `CUSTOM`                                | `baseUrl`                                     | `apiKey`, `headers`, `modelNames`, `isDefaultModelsEnabled`, `isFunctionCallingEnabled`, `clientCertificate` |
| `NVIDIA_NIM`                            | none                                          | `baseUrl`, `apiKey`, `headers`, `modelNames`, `isDefaultModelsEnabled`, `isFunctionCallingEnabled`           |
| `LITELLM`                               | `baseUrl`, `apiKey`                           | `headers`, `modelNames`, `isFunctionCallingEnabled`                                                          |
| `FIREWORKS`, `TOGETHER_AI`, `DEEP_SEEK` | `apiKey`                                      | `modelNames`, `isDefaultModelsEnabled`, `isFunctionCallingEnabled`                                           |
| `TYPE_SAFE_AI`, `PERPLEXITY`            | `apiKey`                                      |                                                                                                              |
| `CLOUDFLARE`                            | `apiKey`, `accountId`                         |                                                                                                              |

For Azure OpenAI, set `baseUrl` to the Azure OpenAI resource endpoint. Provide your Azure deployment names in `modelNames`, or set `isDefaultModelsEnabled: true` to use Arize's default model catalog.

```typescript
import { createIntegration } from "@arizeai/ax-client";

const azure = await createIntegration({
  type: "LLM",
  name: "Production Azure OpenAI",
  config: {
    provider: "AZURE_OPEN_AI",
    baseUrl: "https://my-resource.openai.azure.com",
    apiKey: "<azure-openai-api-key>",
    modelNames: ["support-gpt-4o"],
  },
});
```

```typescript
// Self-hosted LiteLLM proxy: the endpoint and virtual key are both required.
const litellm = await createIntegration({
  type: "LLM",
  name: "Team LiteLLM",
  config: {
    provider: "LITELLM",
    baseUrl: "https://litellm.internal:4000",
    apiKey: "sk-...",
  },
});

// Hosted providers such as Fireworks AI, Together AI, and DeepSeek need only
// the API key.
// Arize resolves the models the key can reach; list `modelNames` for
// fine-tunes or dedicated deployments that cannot be discovered.
const together = await createIntegration({
  type: "LLM",
  name: "Together AI",
  config: { provider: "TOGETHER_AI", apiKey: "..." },
});

// A custom endpoint that requires mTLS takes a client certificate and its
// private key in PEM. Reads return only the certificate's metadata. Rejected
// material throws a BadRequestError whose `code` says why.
const mtls = await createIntegration({
  type: "LLM",
  name: "Internal endpoint",
  config: {
    provider: "CUSTOM",
    baseUrl: "https://llm.internal.example.com/v1",
    apiKey: "...",
    clientCertificate: {
      certificatePem: certPem,
      privateKeyPem: keyPem,
      applyToTokenEndpoint: false,
      applyToModelEndpoint: true,
    },
  },
});
```

## Getting an integration

```typescript
import { getIntegration } from "@arizeai/ax-client";

// By ID
const integration = await getIntegration({
  integration: "your_integration_id",
});

// By name (requires type)
const byName = await getIntegration({
  integration: "Production OpenAI",
  type: "LLM",
});
```

## Testing a saved LLM integration

`testIntegration` sends a request to the specified model using the integration's saved credentials and configuration. Pass the integration and space by name or ID. You need permission to run models in that space.

```typescript
import { testIntegration } from "@arizeai/ax-client";

const result = await testIntegration({
  integration: "Production OpenAI",
  space: "Development",
  model: "gpt-4o",
});

if (!result.success) {
  console.error(result.errorMessage);
}
```

A completed test returns the provider's outcome. A successful test has `success: true` and `errorMessage: null`. A provider failure has `success: false` and an error message. If the API rejects the request, the SDK throws its usual error for that HTTP status.

## Creating a Decision Judge integration

TypeSafe AI, Perplexity, and Cloudflare integrations are used only by [Decision Judge evaluators](#creating-a-decision-judge-evaluator). They take an API key (and the 32-character `accountId` for Cloudflare), with no base URL, headers, or model list. Creating one fails with 400 when this deployment has not enabled that provider. That is a deployment setting, separate from the account's Decision Judge access, which the evaluator and task calls report as 403.

```typescript
import { createIntegration, updateIntegration } from "@arizeai/ax-client";

const typeSafeAi = await createIntegration({
  type: "LLM",
  name: "TypeSafe AI",
  config: { provider: "TYPE_SAFE_AI", apiKey: "<api-key>" },
});

const perplexity = await createIntegration({
  type: "LLM",
  name: "Perplexity",
  config: { provider: "PERPLEXITY", apiKey: "<api-key>" },
});

const cloudflare = await createIntegration({
  type: "LLM",
  name: "Cloudflare",
  config: {
    provider: "CLOUDFLARE",
    apiKey: "<cloudflare-api-token>",
    accountId: "<32-character-account-id>",
  },
});

// Rotate the token or move to another account. These keys cannot be cleared.
await updateIntegration({
  integration: cloudflare.id,
  type: "LLM",
  config: {
    provider: "CLOUDFLARE",
    apiKey: "<new-api-token>",
    accountId: "<new-32-character-account-id>",
  },
});
```

## Updating an integration

`type` is required (it selects the update shape) and is immutable server-side. Provide at least one updatable field; omitted fields are preserved.

```typescript
import { updateIntegration } from "@arizeai/ax-client";

const integration = await updateIntegration({
  integration: "Production OpenAI",
  type: "LLM",
  config: { provider: "OPEN_AI", apiKey: "sk-new-key" },
});

// Remove a custom endpoint's client certificate. Send a certificate without
// `certificatePem` and `privateKeyPem` to change only its scopes.
await updateIntegration({
  integration: "Internal endpoint",
  type: "LLM",
  config: { provider: "CUSTOM", clientCertificate: null },
});
```

When you change an Azure OpenAI endpoint, resupply any stored API key and request headers or pass `null` for each credential you want to clear. An older integration without an endpoint needs `baseUrl` on its next update.

```typescript
import { updateIntegration } from "@arizeai/ax-client";

await updateIntegration({
  integration: "Production Azure OpenAI",
  type: "LLM",
  config: {
    provider: "AZURE_OPEN_AI",
    baseUrl: "https://new-resource.openai.azure.com",
    apiKey: "<azure-openai-api-key-for-new-resource>",
    headers: null, // Or resupply the header map.
    modelNames: ["support-gpt-4o"],
  },
});
```

## Deleting an integration

```typescript
import { deleteIntegration } from "@arizeai/ax-client";

await deleteIntegration({
  integration: "My Support Agent",
  type: "AGENT",
});
```

# Projects

The `@arizeai/ax-client` package allows you to create and manage projects.

## Creating a project

```typescript
import { createProject } from "@arizeai/ax-client";

const project = await createProject({
  space: "my-space",
  name: "my-project",
});
console.log(project);
```

## Getting a project

```typescript
import { getProject } from "@arizeai/ax-client";

const project = await getProject({
  project: "my-project",
  space: "my-space",
});
console.log(project);
```

## Listing projects

```typescript
import { listProjects } from "@arizeai/ax-client";

const { data, pagination } = await listProjects({
  space: "my-space",
  projectType: "HARNESS", // Optional, omit to include all types
});
console.log(data, pagination);
```

## Updating a project

```typescript
import { updateProject } from "@arizeai/ax-client";

const project = await updateProject({
  project: "my-project",
  space: "my-space",
  name: "my-renamed-project",
});
console.log(project);
```

## Deleting a project

```typescript
import { deleteProject } from "@arizeai/ax-client";

await deleteProject({ project: "my-project", space: "my-space" });
```

# API Keys

The `@arizeai/ax-client` package allows you to create, list, delete, revoke, and refresh API keys.

## Creating an API key

```typescript
import { createApiKey } from "@arizeai/ax-client";

const apiKey = await createApiKey({ keyType: "USER", name: "CI pipeline key" });
// Store apiKey.key securely — the full key value is only returned once
console.log(apiKey.key);
```

Service keys are backed by a dedicated bot user.

Account Admin keys can instead pass an empty `organizations` list and inherit access to all organizations and spaces:

```typescript
const accountKey = await createApiKey({
  keyType: "SERVICE",
  name: "account-admin",
  accountRole: { name: "ADMIN" },
  organizations: [],
});
```

For a key with organization and space bindings:

```typescript
const apiKey = await createApiKey({
  keyType: "SERVICE",
  name: "service-key",
  organizations: [
    {
      orgId: "T3JnMTIz",
      spaces: [{ spaceId: "U3BhY2UxMjM", role: { name: "MEMBER" } }],
    },
  ],
  expiresAt: new Date("2027-01-01"),
});
// apiKey.botUser — the bot user created for this key, with resolved role assignments
```

## Listing API keys

```typescript
import { listApiKeys } from "@arizeai/ax-client";

const { data } = await listApiKeys();
console.log(data.map((k) => k.name));

// Filter by key type or status
const { data: userKeys } = await listApiKeys({ keyType: "USER" });

// List service keys for a specific space
const { data: serviceKeys } = await listApiKeys({
  keyType: "SERVICE",
  spaceId: "U3BhY2U6MTIzNDU=",
});

// List service keys created by a specific user (any caller with space access)
const { data: byUser } = await listApiKeys({
  spaceId: "U3BhY2U6MTIzNDU=",
  userId: "VXNlcjoxMjM0NQ==",
});

// Each service key entry carries the same botUser detail createApiKey returns —
// use botUser.id as the userId when creating a role binding for the key.
for (const key of serviceKeys) {
  console.log(key.botUser?.id);
}
```

## Revoking an API key

Sets the key's status to `revoked` and deactivates it immediately. This operation is irreversible; revoking an already-revoked key is a no-op and still succeeds.

```typescript
import { revokeApiKey } from "@arizeai/ax-client";

await revokeApiKey({ apiKeyId: "your-api-key-id" });
```

## Refreshing an API key

Atomically revokes an existing key and issues a replacement with the same metadata (name, description, key type). The old key is invalidated and the new key is activated in a single transaction.

```typescript
import { refreshApiKey } from "@arizeai/ax-client";

const refreshed = await refreshApiKey({ apiKeyId: "your-api-key-id" });
// Store refreshed.key securely — the full key value is only returned once
console.log(refreshed.key);
```

Supply `expiresAt` to set an expiration on the replacement key:

```typescript
const refreshed = await refreshApiKey({
  apiKeyId: "your-api-key-id",
  expiresAt: new Date("2027-01-01"),
});
```

Supply `gracePeriodSeconds` to keep the old key valid for a window after the refresh, giving your services time to adopt the new key before the old one is invalidated:

```typescript
const refreshed = await refreshApiKey({
  apiKeyId: "your-api-key-id",
  gracePeriodSeconds: 3600, // old key stays valid for 1 hour
});
// Store refreshed.key securely — the full key value is only returned once
console.log(refreshed.key);
```

# Roles

The `@arizeai/ax-client` package allows you to create and manage custom roles.

## Creating a role

```typescript
import { createRole } from "@arizeai/ax-client";

const role = await createRole({
  name: "AI Engineer",
  permissions: ["PROJECT_READ", "DATASET_READ", "DATASET_CREATE"],
  description: "Can read and create datasets and experiments.",
});
```

## Listing roles

```typescript
import { listRoles } from "@arizeai/ax-client";

const { data } = await listRoles();
console.log(data.map((r) => r.name));

// Filter to only predefined (system) roles
const { data: predefined } = await listRoles({ isPredefined: true });
```

## Getting a role

```typescript
import { getRole } from "@arizeai/ax-client";

const role = await getRole({ roleId: "your-role-id" });
```

## Updating a role

```typescript
import { updateRole } from "@arizeai/ax-client";

const role = await updateRole({
  roleId: "your-role-id",
  permissions: ["PROJECT_READ", "DATASET_READ"],
});
```

## Deleting a role

```typescript
import { deleteRole } from "@arizeai/ax-client";

await deleteRole({ roleId: "your-role-id" });
```

# Role bindings

The `@arizeai/ax-client` package allows you to bind a role to a user on a project, space, or prompt.

## Creating a role binding

```typescript
import { createRoleBinding } from "@arizeai/ax-client";

const binding = await createRoleBinding({
  userId: "VXNlcjoxMjM0NQ==",
  roleId: "Um9sZTphYmMxMjM=",
  resourceType: "PROJECT",
  resourceId: "UHJvamVjdDphYmMxMjM=",
});
console.log(binding);
```

To bind a role to a prompt, use its prompt ID:

```typescript
const promptBinding = await createRoleBinding({
  userId: "VXNlcjoxMjM0NQ==",
  roleId: "Um9sZTphYmMxMjM=",
  resourceType: "PROMPT",
  resourceId: "UHJvbXB0OmFiYzEyMw==",
});
```

`userId` is the ID of the user to bind the role to. To bind a **service key**, pass its bot
user's ID instead of your own — it is returned as `botUser.id` from `createApiKey` (see
[Creating an API key](#creating-an-api-key) above).

## Listing role bindings

```typescript
import { listRoleBindings } from "@arizeai/ax-client";

const bindings = await listRoleBindings({ resourceType: "SPACE" });
console.log(bindings);
```

## Getting a role binding

```typescript
import { getRoleBinding } from "@arizeai/ax-client";

const binding = await getRoleBinding({ bindingId: "Um9sZUJpbmRpbmc6YWJjMTIz" });
```

## Updating a role binding

```typescript
import { updateRoleBinding } from "@arizeai/ax-client";

const binding = await updateRoleBinding({
  bindingId: "Um9sZUJpbmRpbmc6YWJjMTIz",
  roleId: "Um9sZTphYmMxMjM=",
});
```

## Deleting a role binding

```typescript
import { deleteRoleBinding } from "@arizeai/ax-client";

await deleteRoleBinding({ bindingId: "Um9sZUJpbmRpbmc6YWJjMTIz" });
```

# Resource restrictions

The `@arizeai/ax-client` package allows you to restrict access to a resource so that only explicitly bound users can access it, and to lift that restriction.

```typescript
import { restrictResource, unrestrictResource } from "@arizeai/ax-client";

// Restrict a resource
const restriction = await restrictResource({ resourceId: "your_project_id" });
console.log(restriction);

// Lift the restriction
await unrestrictResource({ resourceId: "your_project_id" });
```

# Organizations

The `@arizeai/ax-client` package allows you to manage organizations.

## Listing organizations

```typescript
import { listOrganizations } from "@arizeai/ax-client";

const result = await listOrganizations();
console.log(result.organizations);
```

## Getting an organization

```typescript
import { getOrganization } from "@arizeai/ax-client";

const org = await getOrganization({ organization: "your-organization-name" });
console.log(org);
```

## Creating an organization

```typescript
import { createOrganization } from "@arizeai/ax-client";

const org = await createOrganization({
  name: "your-organization-name",
  description: "Optional description",
});
console.log(org);
```

## Updating an organization

```typescript
import { updateOrganization } from "@arizeai/ax-client";

const org = await updateOrganization({
  organization: "your-organization-name",
  name: "your-organization-name-updated",
});
console.log(org);
```

## Deleting an organization

> **Warning:** This operation is irreversible and deletes the organization
> and all resources that belong to it, including all spaces and their contents.

```typescript
import { deleteOrganization } from "@arizeai/ax-client";

await deleteOrganization({ organization: "your-organization-name" });
```

# Organization memberships

## Adding a user to an organization

```typescript
import { addOrganizationUser } from "@arizeai/ax-client";

const membership = await addOrganizationUser({
  organizationId: "org_abc123",
  userId: "VXNlcjoxMjM0NQ==",
  role: { type: "PREDEFINED", name: "MEMBER" },
});
console.log(membership);
```

## Removing a user from an organization

```typescript
import { removeOrganizationUser } from "@arizeai/ax-client";

await removeOrganizationUser({
  organizationId: "org_abc123",
  userId: "VXNlcjoxMjM0NQ==",
});
```

# Users

The `@arizeai/ax-client` package allows you to manage users.

> **Note:** Unlike organizations, users are identified by opaque ID only — not
> by name. User display names are not unique within an account, so all functions
> require the user's ID.

## Listing users

```typescript
import { listUsers } from "@arizeai/ax-client";

const result = await listUsers();
console.log(result.data);
```

## Getting a user

```typescript
import { getUser } from "@arizeai/ax-client";

const user = await getUser({ userId: "VXNlcjoxMjM0NQ==" });
console.log(user);
```

## Creating a user

The `inviteMode` parameter controls how the user is invited:

- `"EMAIL_LINK"` — sends the user an email with a verification link.
- `"TEMPORARY_PASSWORD"` — issues a one-time password returned in the response.
- `"NONE"` — pre-provisions an SSO user directly; no invitation is sent and the
  user is immediately active via the configured identity provider.

Returns a `UserCreated` object (HTTP 201) for a new user, or a `User` object
(HTTP 200) when an existing `invited` user is returned as-is (idempotent — the
invitation is not resent).

```typescript
import { createUser } from "@arizeai/ax-client";

const user = await createUser({
  name: "Jane Smith",
  email: "jane.smith@example.com",
  role: { type: "PREDEFINED", name: "MEMBER" },
  inviteMode: "EMAIL_LINK",
});
console.log(user);
```

## Updating a user

```typescript
import { updateUser } from "@arizeai/ax-client";

const user = await updateUser({
  userId: "VXNlcjoxMjM0NQ==",
  name: "Jane Smith Updated",
  isDeveloper: true,
});
console.log(user);
```

## Deleting a user

> **Warning:** This operation permanently blocks the user from the account.
> Blocked users cannot be re-invited — inactive is a terminal state. The
> operation cascades to organization memberships, space memberships, API keys,
> and role bindings.

```typescript
import { deleteUser } from "@arizeai/ax-client";

await deleteUser({ userId: "VXNlcjoxMjM0NQ==" });
```

## Resending a user invitation

```typescript
import { resendInvitation } from "@arizeai/ax-client";

await resendInvitation({ userId: "VXNlcjoxMjM0NQ==" });
```

## Resetting a user's password

```typescript
import { resetPassword } from "@arizeai/ax-client";

await resetPassword({ userId: "VXNlcjoxMjM0NQ==" });
```

## Bulk deleting users

Delete multiple users by ID and/or email. Each entry's outcome is returned individually.

```typescript
import { bulkDeleteUsers } from "@arizeai/ax-client";

const results = await bulkDeleteUsers({
  userIds: ["VXNlcjoxMjM0NQ=="],
  emails: ["jane.smith@example.com"],
});
for (const r of results) {
  console.log(r.userId, r.status, r.error ?? "");
}
```

# Spaces

The `@arizeai/ax-client` package allows you to create and manage spaces.

Space responses from list, get, create, and update include `organizationId`,
the ID of the parent organization, when the server supports this field.
Older server versions may omit it.

## Listing spaces

```typescript
import { listSpaces } from "@arizeai/ax-client";

const spaces = await listSpaces({
  organizationId: "QWNjb3VudE9yZ2FuaXphdGlvbjox",
});
console.log(spaces);
```

Omit `organizationId` to list accessible spaces from all organizations. The SDK
sends this value as the REST query parameter `org_id`.

## Getting a space

```typescript
import { getSpace } from "@arizeai/ax-client";

const space = await getSpace({ space: "my-space" });
console.log(space);
```

## Creating a space

```typescript
import { createSpace } from "@arizeai/ax-client";

const space = await createSpace({
  organizationId: "T3JnYW5pemF0aW9uOmFiYzEyMw==",
  name: "your_space_name",
  isPrivate: true, // omit or set false for a public space (default)
});
```

Private spaces are visible only to their members and account/org/space admins.
A warning is logged when `isPrivate: true` to remind you to add members before
the space becomes inaccessible to other users.

## Updating a space

```typescript
import { updateSpace } from "@arizeai/ax-client";

const space = await updateSpace({
  space: "my-space",
  name: "updated_space_name",
  isPrivate: false, // omit to preserve the current visibility
});
```

## Deleting a space

```typescript
import { deleteSpace } from "@arizeai/ax-client";

await deleteSpace({ space: "my-space" });
```

# Space memberships

## Adding a user to a space

```typescript
import { addSpaceUser } from "@arizeai/ax-client";

const membership = await addSpaceUser({
  spaceId: "spc_abc123",
  userId: "VXNlcjoxMjM0NQ==",
  role: { type: "PREDEFINED", name: "MEMBER" },
});
console.log(membership);
```

## Listing users in a space

```typescript
import { listSpaceUsers } from "@arizeai/ax-client";

const page = await listSpaceUsers({ spaceId: "spc_abc123" });
```

Pages can be shorter than the requested limit; follow `pagination.hasMore` and
`pagination.nextCursor` to fetch all results.
Results are ordered by creation time, oldest first, with user ID as a tiebreaker.

## Removing a user from a space

```typescript
import { removeSpaceUser } from "@arizeai/ax-client";

await removeSpaceUser({
  spaceId: "spc_abc123",
  userId: "VXNlcjoxMjM0NQ==",
});
```

# Webhooks

Webhooks are beta: every call logs a one-time warning and the API may change. A webhook is an organization-owned HTTPS destination. Pass a webhook ID, or a name together with `organization`.

## Listing webhooks

```typescript
import { listWebhooks } from "@arizeai/ax-client";

const webhooks = await listWebhooks({ organization: "my-org" });
console.log(webhooks.data);
```

## Creating a webhook

```typescript
import { createWebhook } from "@arizeai/ax-client";

const webhook = await createWebhook({
  organization: "my-org",
  name: "deploy-notifier",
  url: "https://example.com/hooks/arize",
  authType: "HMAC_SHA256",
});
// Only returned here. Store it now; afterwards only signingSecretHint is readable.
console.log(webhook.signingSecret);
```

`authToken` and `headers` are write-only and never come back in any response.

## Getting, updating, testing, and deleting a webhook

```typescript
import {
  getWebhook,
  updateWebhook,
  testWebhook,
  deleteWebhook,
} from "@arizeai/ax-client";

const webhook = await getWebhook({
  webhook: "deploy-notifier",
  organization: "my-org",
});
// Omitted fields keep their value; pass `description: null` to clear it.
await updateWebhook({
  webhook: "deploy-notifier",
  organization: "my-org",
  timeoutMs: 10000,
});
const outcome = await testWebhook({
  webhook: "deploy-notifier",
  organization: "my-org",
});
console.log(outcome.statusCode, outcome.errorMessage);
await deleteWebhook({ webhook: "deploy-notifier", organization: "my-org" });
```

## Listing delivery attempts

```typescript
import { listWebhookDeliveryAttempts } from "@arizeai/ax-client";

const attempts = await listWebhookDeliveryAttempts({
  webhook: "deploy-notifier",
  organization: "my-org",
  limit: 100, // up to 500
});
console.log(attempts.data);
```

# Webhook subscriptions

A subscription delivers one event from one prompt or evaluator to one webhook. Subscriptions have no name and are addressed by ID.

## Subscribing a webhook to an event

```typescript
import { createWebhookSubscription } from "@arizeai/ax-client";

const subscription = await createWebhookSubscription({
  webhook: "deploy-notifier",
  organization: "my-org",
  sourceType: "PROMPT",
  sourceId: "your_prompt_id",
  event: "PROMPT_VERSION_CREATED",
});
```

## Listing, getting, and deleting subscriptions

```typescript
import {
  listWebhookSubscriptions,
  getWebhookSubscription,
  deleteWebhookSubscription,
} from "@arizeai/ax-client";

// sourceType and sourceId go together; omit both to list every readable subscription.
const subscriptions = await listWebhookSubscriptions({
  sourceType: "PROMPT",
  sourceId: "your_prompt_id",
});
const subscription = await getWebhookSubscription({
  subscriptionId: "your_subscription_id",
});
await deleteWebhookSubscription({ subscriptionId: "your_subscription_id" });
```

# REST endpoints

It is recommended to use the methods in this package. If more control is desired, you can use the client directly. The client provides a type-safe fetch for the entire Arize AX REST API.

```typescript
import { createClient } from "@arizeai/ax-client";

const client = createClient();

// Get all datasets
const response = await client.GET("/v2/datasets");
```

## SAML identity providers

Unmanaged mappings return `project_roles: null` (`projectRoles: null` in TypeScript). Arrays, including empty arrays, enable project-role management for the whole identity provider. With role sync enabled, login replaces all project bindings, including manual grants, using the user's matched mappings. Manual grants are preserved only when all mappings are unmanaged.

> **Warning:** The SAML API is alpha and can change without notice.

List returns summary fields. Use get to read metadata, default roles and role mappings. Non-empty space or project assignments require an organization.

Requires Enterprise account-admin access. All operations use the authenticated account.

```typescript
import {
  listSamlIdentityProviders,
  getSamlIdentityProvider,
  updateSamlIdentityProvider,
} from "@arizeai/ax-client";
const page = await listSamlIdentityProviders({ limit: 100 });
const idp = await getSamlIdentityProvider({ idpId: page.data[0].id });
await updateSamlIdentityProvider({
  idpId: idp.id,
  syncUserRoles: false,
});
```

Use `createSamlIdentityProvider({...})` and `deleteSamlIdentityProvider({idpId})` for creation and removal. Supply one metadata source. Disable enforcement before deletion. File-managed configurations are read-only. Updates forward only supplied fields, including explicit false and null.

### SAML role mappings

Use `listSamlRoleMappings({ idpId })`, `addSamlRoleMapping({ idpId, attributes, isAccountAdmin })`, `updateSamlRoleMapping({ idpId, mappingId, ...fields })`, and `removeSamlRoleMapping({ idpId, mappingId })`. Responses use camelCase fields. Mapping IDs remain stable on update. Omit `projectRoles` to preserve the configuration, pass `[]` to manage and clear roles, or `null` to leave this mapping unmanaged. Manual project roles are preserved only when every mapping is unmanaged.

Mapping priority follows configuration order. For custom space roles and project roles, the first matching rule for each resource wins. Built-in space roles use the most permissive matching built-in role. Adding a mapping places it last; updating it preserves its position. Removing and re-adding it moves it to the end and can change effective roles for users who match multiple rules.

For existing users, changes to stored role assignments apply at their next successful SAML login only when `syncUserRoles` is true. Mapping changes do not revoke current sessions or API keys.
