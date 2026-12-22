# @arizeai/ax-client

## [1.34.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.33.0...arize-js-sdk/v1.34.0) (2026-12-22)


### 🎁 New Features

* **api:** promote Projects REST operations to stable ([#100188](https://github.com/Arize-ai/arize/issues/100188)) ([f2234de](https://github.com/Arize-ai/arize/commit/f2234dea64b4ae4aeb700345eb9917f74b377682))
* **sdk:** split span deletes into delete-by-IDs and delete-by-time-range calls ([#99131](https://github.com/Arize-ai/arize/issues/99131)) 
* **sdk:** promote unified Integrations client methods to Stable ([#99411](https://github.com/Arize-ai/arize/issues/99411)) ([40ff2f7](https://github.com/Arize-ai/arize/commit/40ff2f73433331bfe6d346ee72f9b32f9c0bbe95))
* **sdk:** split span deletes into delete-by-IDs and delete-by-time-range calls ([#99131](https://github.com/Arize-ai/arize/issues/99131)) ([f49fa9d](https://github.com/Arize-ai/arize/commit/f49fa9d45483ce398b9f6142317d058c9103a0d1))


### 🐛 Bug Fixes

* **spaces:** [1/5] correct nullability and gradient pattern in Space schema ([#99781](https://github.com/Arize-ai/arize/issues/99781)) ([a29183e](https://github.com/Arize-ai/arize/commit/a29183e79377c0f34742cf54d6e238171d2fe7a3))
* **spaces:** [2/5] align add-user errors and PATCH contracts ([#99782](https://github.com/Arize-ai/arize/issues/99782)) ([e7394b8](https://github.com/Arize-ai/arize/commit/e7394b8e14e70d2ad0ad5c9244400c160aafb2a1))

## [1.33.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.32.0...arize-js-sdk/v1.33.0) (2026-12-11)


### ⚠️ BREAKING CHANGES

* **integrations:** `listAiIntegrations`, `createAiIntegration`, `getAiIntegration`, `updateAiIntegration` and `deleteAiIntegration` are removed. Use `listIntegrations`, `createIntegration`, `getIntegration`, `updateIntegration` and `deleteIntegration`, which manage both LLM and agent integrations. See the [Integrations docs](https://arize.com/docs/api-clients/typescript/version-1/client-resources/integrations) for how to switch. ([#98637](https://github.com/Arize-ai/arize/pull/98637)) ([9418035](https://github.com/Arize-ai/arize/commit/9418035273ebdd492530a3468ed673dacb7918a2))

  ```typescript
  import { createIntegration, listIntegrations } from "@arizeai/ax-client";

  const llm = await createIntegration({
    type: "LLM",
    name: "Production OpenAI",
    config: { provider: "OPEN_AI", apiKey: "sk-..." },
  });

  const llms = await listIntegrations({ type: "LLM" });
  ```


### 🎁 New Features

* **resource restrictions:** `restrictResource` and `unrestrictResource` are now stable, along with listing restrictions. ([#98689](https://github.com/Arize-ai/arize/pull/98689)) ([756684a](https://github.com/Arize-ai/arize/commit/756684af0608b22303d8131b61c733aeebd07309))
* **status:** Alignment, Dashboards, Datasets, Entity tags, Evaluator templates, Experiments, Integrations, Monitors, Tags, and Webhooks operations move from alpha to beta. ([#98389](https://github.com/Arize-ai/arize/pull/98389)) ([4eadecb](https://github.com/Arize-ai/arize/commit/4eadecbcee3c2706f9bf145a2be57f944b4a3ac8))
* **projects:** `listProjects` takes `projectType` to filter by `APPLICATION`, `HARNESS`, or `EXPERIMENT`. ([#98353](https://github.com/Arize-ai/arize/pull/98353)) ([cd5002a](https://github.com/Arize-ai/arize/commit/cd5002a20eb92067939d7f33e000ada7d4d851bb))
* **spaces:** new `listSpaceUsers` lists a space's users and the roles that give them access. ([#73418](https://github.com/Arize-ai/arize/pull/73418)) ([fcd0fbf](https://github.com/Arize-ai/arize/commit/fcd0fbf28bf4e8558bb49a89c81f36fa388fb6b9))

## [1.32.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.31.1...arize-js-sdk/v1.32.0) (2026-12-07)


### 🎁 New Features

* **alignment:** add the alignment sub-client to create, get and list alignment tasks, and to create and list alignment runs. ([#97675](https://github.com/Arize-ai/arize/issues/97675)) ([2dc4783](https://github.com/Arize-ai/arize/commit/2dc478343280eda28d8b1a75e16d521af896f68e))
* **integrations:** add Azure OpenAI provider. ([#97643](https://github.com/Arize-ai/arize/issues/97643)) ([8484f91](https://github.com/Arize-ai/arize/commit/8484f91abc13bc76b7d3eada874f0f279dd818cb))
* **integrations:** add client certificates (mTLS) on custom LLM integrations. ([#96270](https://github.com/Arize-ai/arize/issues/96270)) ([a5eb81d](https://github.com/Arize-ai/arize/commit/a5eb81d043abc688cc9d96114994c575eb43c7c4))
* **tasks:** Decision Judge tasks can target dataset experiments: `createDecisionJudgeEvaluationTask` accepts `dataset` with required `experimentIds`. `project` and `dataset` are mutually exclusive. ([#94383](https://github.com/Arize-ai/arize/issues/94383)) ([478a347](https://github.com/Arize-ai/arize/commit/478a34718e99e62d776776c144d31d7fcf9a3b41))
* **roles:** roles are promoted to stable. ([#96915](https://github.com/Arize-ai/arize/issues/96915)) ([6603e83](https://github.com/Arize-ai/arize/commit/6603e832b7ea2d2b6d6623ebcc1e180eb3ff3a33))

## [1.31.1](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.31.0...arize-js-sdk/v1.31.1) (2026-10-14)


### 🐛 Bug Fixes

* **spaces:** return space organization IDs without changing filters ([#89713](https://github.com/Arize-ai/arize/issues/89713)) ([a95ed00](https://github.com/Arize-ai/arize/commit/a95ed00f704bb471428ec7b69b401567e9ce8354))
* align version 404 details; fix createUser SDK docstring ([#90536](https://github.com/Arize-ai/arize/issues/90536)) ([392dada](https://github.com/Arize-ai/arize/commit/392dada930819c712a662b0e9909efc62eb8370e))

## [1.31.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.30.1...arize-js-sdk/v1.31.0) (2026-10-13)


### 🎁 New Features

* adding preview truncation to list spans ([#89694](https://github.com/Arize-ai/arize/issues/89694)) ([71202f9](https://github.com/Arize-ai/arize/commit/71202f9163d0d1466cec70bb6d64bb8f23e47c85))

## [1.30.1](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.30.0...arize-js-sdk/v1.30.1) (2026-09-30)


### 📚 Documentation

* **ax-client:** document the per-provider llm integration configs ([#88583](https://github.com/Arize-ai/arize/issues/88583)) ([763046b](https://github.com/Arize-ai/arize/commit/763046b3080715a767f2fe54b1fd4a992f94b3af))

## [1.30.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.29.0...arize-js-sdk/v1.30.0) (2026-09-29)


### 🎁 New Features

* **datasets:** adding complex filter queries to list dataset examples ([#88160](https://github.com/Arize-ai/arize/issues/88160)) ([8d44e41](https://github.com/Arize-ai/arize/commit/8d44e41497a481d09a984d103fd4809a44d34a04))
* **experiments:** adding complex filter queries to list experiment runs ([#87925](https://github.com/Arize-ai/arize/issues/87925)) ([49b812a](https://github.com/Arize-ai/arize/commit/49b812a1adf4a90fa167609e9215f871c3c48ba2))

## [1.29.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.28.0...arize-js-sdk/v1.29.0) (2026-09-09)


### 🎁 New Features

* Add support for session annotations ([#84868](https://github.com/Arize-ai/arize/issues/84868)) ([a19b7f2](https://github.com/Arize-ai/arize/commit/a19b7f2f859ba2025a86aec156aaf0e97e745531))
* **evaluators:** Add evaluator schema and routing ([#84209](https://github.com/Arize-ai/arize/issues/84209)) ([3dc0205](https://github.com/Arize-ai/arize/commit/3dc02057ad6983ee733bb9961dbba10fe37f69a5))
* **auth:** Add dashboard resource restrictions API (needs [#84566](https://github.com/Arize-ai/arize/issues/84566)) ([#84567](https://github.com/Arize-ai/arize/issues/84567)) ([ebd3224](https://github.com/Arize-ai/arize/commit/ebd32248bd2578948f45b165a31111f4c293aef1))
* Bump categorical annotation configuration limits ([#86027](https://github.com/Arize-ai/arize/issues/86027)) ([695581c](https://github.com/Arize-ai/arize/commit/695581c7e9d6c1397e7fed46fe2ceeeeee2a0dde))
* **traces:** Add trace and session record support in annotation queues ([#85836](https://github.com/Arize-ai/arize/issues/85836)) ([fb7ddc2](https://github.com/Arize-ai/arize/commit/fb7ddc2b19221a283a564408981a40cb627f1eb5))
* **evaluators:** Add remote evaluator support ([#82177](https://github.com/Arize-ai/arize/issues/82177)) ([60f587b](https://github.com/Arize-ai/arize/commit/60f587bbad2fe01871fc5af53fb60673e141799d))


### 🐛 Bug Fixes

* Fix query-filter/query-mapping validation gaps ([#85343](https://github.com/Arize-ai/arize/issues/85343)) ([bfa8a6f](https://github.com/Arize-ai/arize/commit/bfa8a6fe3aa7e22622a7173fbbf0b0d4c5a3aa62))

## [1.28.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.27.0...arize-js-sdk/v1.28.0) (2026-08-07)


### 🎁 New Features

* **api/v2:** pin eval tasks to a specific evaluator version ([#82056](https://github.com/Arize-ai/arize/issues/82056)) ([e3778c1](https://github.com/Arize-ai/arize/commit/e3778c1bcb3e95a546972470825bd4a672311361))
* **openapi:** [4/6] separate prompt and integration request schemas ([#82013](https://github.com/Arize-ai/arize/issues/82013)) ([494f3d7](https://github.com/Arize-ai/arize/commit/494f3d733bfc634b25347d0e0548e2577518c7d0))
* **sdk-js:** add integrations module (llm+agent CRUD), agent_call tasks, experiments integrationId ([#79760](https://github.com/Arize-ai/arize/issues/79760)) ([dda7b42](https://github.com/Arize-ai/arize/commit/dda7b4257a68180ab76f44098f538f5f1c70e079))
* **spans:** add start_time/end_time to DELETE /v2/spans ([#82009](https://github.com/Arize-ai/arize/issues/82009)) ([e8f963b](https://github.com/Arize-ai/arize/commit/e8f963baf1a5cf69417891af493c814e7dbffcc1))


### 🐛 Bug Fixes

* **api/v2:** require classification_choices & default data_granularity on REST eval, regen SDKs [4/4] ([#79714](https://github.com/Arize-ai/arize/issues/79714)) ([9bd254d](https://github.com/Arize-ai/arize/commit/9bd254d978fb5c8dd8e17fdaab23158426a694db))

## [1.27.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.26.0...arize-js-sdk/v1.27.0) (2026-08-04)


### 🎁 New Features

* Enable standalone experiments in the REST write and read paths ([#80940](https://github.com/Arize-ai/arize/issues/80940)) ([c017acd](https://github.com/Arize-ai/arize/commit/c017acd7a227a48d597f805ad45e8a0d9b9a0b51))
* **js-sdk:** Enable standalone experiment creation ([#81103](https://github.com/Arize-ai/arize/issues/81103)) ([1f95a9c](https://github.com/Arize-ai/arize/commit/1f95a9cf02cecb502089529f1f420482fd788ae8))


### 🐛 Bug Fixes

* **ts-sdk:** add null support for clearable fields in update functions ([#80981](https://github.com/Arize-ai/arize/issues/80981)) ([0c95f01](https://github.com/Arize-ai/arize/commit/0c95f010b89f1fd19188f6fcd4c282e247371c31))

## [1.26.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.25.0...arize-js-sdk/v1.26.0) (2026-07-24)


### 🎁 New Features

* Make dataset id and dataset version id nullable in the REST API experiment response schema ([#80200](https://github.com/Arize-ai/arize/issues/80200)) ([2cd9eaf](https://github.com/Arize-ai/arize/commit/2cd9eaf5c9a15fa9db3ef2c6cd2d462b077efa32))


### 🐛 Bug Fixes

* **cli:** reject CODE_EVALUATION tasks with multiple custom code evaluators ([#79880](https://github.com/Arize-ai/arize/issues/79880)) ([b10d1dd](https://github.com/Arize-ai/arize/commit/b10d1dda6549449d04b8f48681f374bd9fb9a747)), closes [#79853](https://github.com/Arize-ai/arize/issues/79853)
* **onlinetasks:** reject CODE_EVALUATION tasks with multiple custom code ([b10d1dd](https://github.com/Arize-ai/arize/commit/b10d1dda6549449d04b8f48681f374bd9fb9a747))

## [1.25.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.24.0...arize-js-sdk/v1.25.0) (2026-07-22)


### 🎁 New Features

* **datasets:** add update_examples to Go and JS SDKs ([#78586](https://github.com/Arize-ai/arize/issues/78586)) ([103c8b1](https://github.com/Arize-ai/arize/commit/103c8b1f2ca97bf7ba8c44f2de283f83ff1373d3))
* **service-keys:** multi-space/multi-org support — OpenAPI + Go backend ([#76038](https://github.com/Arize-ai/arize/issues/76038)) ([d6dbeb5](https://github.com/Arize-ai/arize/commit/d6dbeb5db7f0d9f1316f8b7bca5989d0570de332))


### 📚 Documentation

* fix and modernize doc links in SDK READMEs ([#79991](https://github.com/Arize-ai/arize/issues/79991)) ([f8a893e](https://github.com/Arize-ai/arize/commit/f8a893efcc8062b0b31ab9672830c17989f3ab22))

## [1.24.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.23.0...arize-js-sdk/v1.24.0) (2026-07-17)

> **Minor release.** The v2 REST API standardization ([#78907](https://github.com/Arize-ai/arize/pull/78907)) is technically breaking, but **only affects endpoints/methods in `alpha` or `beta`** — all gated behind the pre-release opt-in and documented with a warning. **No stable surface changes.**

### ⚠ BREAKING CHANGES (pre-release only)

* **enums:** standardize all enum values to `SCREAMING_SNAKE_CASE` — AI integrations, prompts, evaluators, tasks, orgs, spaces, users, API keys, and roles ([#78718](https://github.com/Arize-ai/arize/issues/78718), [#78720](https://github.com/Arize-ai/arize/issues/78720), [#78721](https://github.com/Arize-ai/arize/issues/78721), [#78722](https://github.com/Arize-ai/arize/issues/78722)) ([b17b78d](https://github.com/Arize-ai/arize/commit/b17b78d6a68bf8a6e0736df251a73a9dc0c33cab))
* **types:** apply type-naming convention across dataset, org/space/user, access-control, and API-key/audit-log schemas ([#78740](https://github.com/Arize-ai/arize/issues/78740), [#79098](https://github.com/Arize-ai/arize/issues/79098), [#79101](https://github.com/Arize-ai/arize/issues/79101), [#79099](https://github.com/Arize-ai/arize/issues/79099)) ([b17b78d](https://github.com/Arize-ai/arize/commit/b17b78d6a68bf8a6e0736df251a73a9dc0c33cab))
* **openapi:** enforce verb-first `operationId` naming (`*ListResponse` → `List*Response`), incl. annotation-config & evaluator-version request schemas ([#79270](https://github.com/Arize-ai/arize/issues/79270), [#79433](https://github.com/Arize-ai/arize/issues/79433)) ([b17b78d](https://github.com/Arize-ai/arize/commit/b17b78d6a68bf8a6e0736df251a73a9dc0c33cab))
* **prompts:** `setPromptVersionLabels` now returns the full `PromptVersion` ([#79278](https://github.com/Arize-ai/arize/issues/79278)) ([b17b78d](https://github.com/Arize-ai/arize/commit/b17b78d6a68bf8a6e0736df251a73a9dc0c33cab))

### 🎁 New Features

* **api:** return `404` for list endpoints when the scoped resource is missing or inaccessible ([#79279](https://github.com/Arize-ai/arize/issues/79279)) ([b17b78d](https://github.com/Arize-ai/arize/commit/b17b78d6a68bf8a6e0736df251a73a9dc0c33cab))
* **openapi:** enforce naming conventions and extract shared nested schemas ([#79103](https://github.com/Arize-ai/arize/issues/79103)) ([b17b78d](https://github.com/Arize-ai/arize/commit/b17b78d6a68bf8a6e0736df251a73a9dc0c33cab))
* **spectral:** enforce lockstep naming and strict nested-schema lint rules ([#79280](https://github.com/Arize-ai/arize/issues/79280)) ([b17b78d](https://github.com/Arize-ai/arize/commit/b17b78d6a68bf8a6e0736df251a73a9dc0c33cab))

### 🐛 Bug Fixes

* **ci:** fix the OpenAPI lint check ([#78913](https://github.com/Arize-ai/arize/issues/78913)) ([b17b78d](https://github.com/Arize-ai/arize/commit/b17b78d6a68bf8a6e0736df251a73a9dc0c33cab))
* **openapi:** resolve follow-up gaps from the REST API audit ([#79440](https://github.com/Arize-ai/arize/issues/79440)) ([b17b78d](https://github.com/Arize-ai/arize/commit/b17b78d6a68bf8a6e0736df251a73a9dc0c33cab))

### ❔ Miscellaneous Chores

* promote pre-release stage from `alpha` to `beta` ([#78707](https://github.com/Arize-ai/arize/issues/78707)) ([b17b78d](https://github.com/Arize-ai/arize/commit/b17b78d6a68bf8a6e0736df251a73a9dc0c33cab))

---

## Migration notes — pre-release (`alpha`/`beta`) consumers only

These renames flow from the OpenAPI spec into the generated v2 client. **Public function names are unchanged** (e.g. `listApiKeys()`, `createUser()`, `updateTask()`) — what changed are the string-literal enum values you pass/receive and the exported types you import.

**Enum values → `SCREAMING_SNAKE_CASE`:**

| Context | Before | After |
|---|---|---|
| Role name / type | `"member"`, `{ type: "predefined" }` | `"MEMBER"`, `{ type: "PREDEFINED" }` |
| User status | `"active"`, `"invited"`, `"expired"` | `"ACTIVE"`, `"INVITED"`, `"EXPIRED"` |
| Invite mode | `"email_link"`, `"temporary_password"`, `"none"` | `"EMAIL_LINK"`, `"TEMPORARY_PASSWORD"`, `"NONE"` |
| API key type (`keyType`) | `"user"`, `"service"` | `"USER"`, `"SERVICE"` |
| Message role | `"system"`, `"user"` | `"SYSTEM"`, `"USER"` |
| Task / experiment type | `"template_evaluation"`, `"llm_generation"` | `"TEMPLATE_EVALUATION"`, `"LLM_GENERATION"` |
| Input variable format | `"f_string"`, `"mustache"` | `"F_STRING"`, `"MUSTACHE"` |
| Provider | `"open_ai"` / `"openAI"` | `"OPEN_AI"` |
| Optimization direction | `"maximize"` | `"MAXIMIZE"` |
| Evaluator type / managed evaluator | `"managed"`, `"JSONParseable"` | `"MANAGED"`, `"JSON_PARSEABLE"` |
| Task run status | `"completed"`, `"failed"`, `"cancelled"` | `"COMPLETED"`, `"FAILED"`, `"CANCELLED"` |
| Assignment method / record type | `"all"`, `"span"` | `"ALL"`, `"SPAN"` |

⚠️ **Value change, not just casing** — API key `status`: `"deleted"` → **`"REVOKED"`**.

**Exported types renamed** (if you import them from `@arizeai/ax-client`):

* List responses: `<Noun>ListResponse` → `List<Nouns>Response` (e.g. `ExperimentRunsListResponse` → `ListExperimentRunsResponse`).
* `ApiKeyCreated` split into `ApiKey` (full key, returned on create/refresh) and `ApiKeyRedacted` (masked key, returned in list results).
* `UserCreatedResponse` → `CreateUserResponse`.
* `DatasetExampleInput` → `CreateDatasetExampleInput`; `DatasetExampleUpdate` → `UpdateDatasetExampleInput`.

**Behavior change:** `setPromptVersionLabels` now resolves to the updated `PromptVersion` (previously `{ labels }`).


## [1.23.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.22.0...arize-js-sdk/v1.23.0) (2026-07-10)


### 🎁 New Features

* **resource-restrictions:** adding list functionality ([#77893](https://github.com/Arize-ai/arize/issues/77893)) ([c7ab635](https://github.com/Arize-ai/arize/commit/c7ab63571be8568373178d78c7f8023e033efea0))
* **datasets:** add batched `delete_examples` ([#77138](https://github.com/Arize-ai/arize/issues/77138)) ([906ffbd](https://github.com/Arize-ai/arize/commit/906ffbd7e15430dbdd4864390d58c51e2d2845eb))
* **annotation-configs:** splitting create function into functions per type ([#78082](https://github.com/Arize-ai/arize/issues/78082)) ([c7ec542](https://github.com/Arize-ai/arize/commit/c7ec542450d3c34a1a6724176e3705db4a7b1eee))

### 💫 Code Refactoring

* promote 5 endpoints from alpha to beta ([#77386](https://github.com/Arize-ai/arize/issues/77386)) ([64fd321](https://github.com/Arize-ai/arize/commit/64fd321a7be190ed1e91d4b0133122644e11d441))

## [1.22.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.21.0...arize-js-sdk/v1.22.0) (2026-07-02)


### 🎁 New Features

* **audit-logs:** Paginated audit log retrieval for enterprise accounts ([#72292](https://github.com/Arize-ai/arize/issues/72292)) ([3a0a4d2](https://github.com/Arize-ai/arize/commit/3a0a4d28d8ee789ed72e1c6ce515c330d02782b1))
* **experiments:** pagination for experiment runs ([#76009](https://github.com/Arize-ai/arize/issues/76009)) ([fdafcb4](https://github.com/Arize-ai/arize/commit/fdafcb462ea9e95f45838e6f411b7199e3804bd6)), closes [#71230](https://github.com/Arize-ai/arize/issues/71230)


### 🐛 Bug Fixes

* add harness/remote evaluator support ([#77172](https://github.com/Arize-ai/arize/issues/77172)) ([743115c](https://github.com/Arize-ai/arize/commit/743115cc8c24227f6148371e34f4967ccafcb93c)), closes [#77058](https://github.com/Arize-ai/arize/issues/77058)

## [1.21.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.20.0...arize-js-sdk/v1.21.0) (2026-06-25)


### 🎁 New Features

* **datasets:** cursor pagination for List Dataset Examples ([#76007](https://github.com/Arize-ai/arize/issues/76007)) ([47a9d4a](https://github.com/Arize-ai/arize/commit/47a9d4ab3d17b8ccaf741cceb848ef0c8ba9dec4))


### 🐛 Bug Fixes

* **rest-api:** spans DELETE — structured 200 with completed/deleted/not_deleted, 503 for errors ([#73611](https://github.com/Arize-ai/arize/issues/73611)) ([d9ceb12](https://github.com/Arize-ai/arize/commit/d9ceb122a2484302767bb1e86539be3abca8b0aa))

## [1.20.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.19.0...arize-js-sdk/v1.20.0) (2026-06-23)


### 🎁 New Features

* promote annotation /annotate endpoints to beta + cap queue annotate array ([#75836](https://github.com/Arize-ai/arize/issues/75836)) ([d1bf960](https://github.com/Arize-ai/arize/commit/d1bf960076ff425d4f4cfd979ba2fa2976ab75b1))

## [1.19.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.18.1...arize-js-sdk/v1.19.0) (2026-06-11)

### 🎁 New Features

- **api-keys:** add revoke support ([#74113](https://github.com/Arize-ai/arize/issues/74113)) ([9fe89af](https://github.com/Arize-ai/arize/commit/9fe89afce869d4ee1990d3fdd7e3548584e77b36))

### 💫 Code Refactoring

- **api-keys:** remove delete method ([#74113](https://github.com/Arize-ai/arize/issues/74113)) ([9fe89af](https://github.com/Arize-ai/arize/commit/9fe89afce869d4ee1990d3fdd7e3548584e77b36))

## [1.18.1](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.18.0...arize-js-sdk/v1.18.1) (2026-06-10)

### ❔ Miscellaneous Chores

- send SDK identity via headers ([#74487](https://github.com/Arize-ai/arize/issues/74487)) ([f0b7bbb](https://github.com/Arize-ai/arize/commit/f0b7bbba087d349311e1b6ad1497c062c8aa6474))

## [1.18.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.17.0...arize-js-sdk/v1.18.0) (2026-06-08)

### 🎁 New Features

- **experiments:** support for appending experiment runs ([#72134](https://github.com/Arize-ai/arize/issues/72134)) ([f761a25](https://github.com/Arize-ai/arize/commit/f761a259acb04dd40ea489f1e8e1f09143d01ecb))

### ❔ Miscellaneous Chores

- promote evaluators, role-bindings (CRUD), spans list, and users to BETA ([#73280](https://github.com/Arize-ai/arize/issues/73280)) ([ad1ee37](https://github.com/Arize-ai/arize/commit/ad1ee374872dd0d9afdbcccec1b74275b26d3a7c))

## [1.17.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.16.0...arize-js-sdk/v1.17.0) (2026-06-02)

### 🎁 New Features

- **prompts:** add get version support ([#73169](https://github.com/Arize-ai/arize/issues/73169)) ([ab4ad3a](https://github.com/Arize-ai/arize/commit/ab4ad3a4b18e0890e0135b15f4c4e89be4899046))

### 🐛 Bug Fixes

- set default pagination limit to 50 for all list operations ([#73195](https://github.com/Arize-ai/arize/issues/73195)) ([ac402f3](https://github.com/Arize-ai/arize/commit/ac402f37a099a09f0eee65952418509c89113ea2))

### 💫 Code Refactoring

- **prompts:** rename `prompts.get_label` to `prompts.get_version_by_label` ([#73168](https://github.com/Arize-ai/arize/issues/73168)) ([67094cb](https://github.com/Arize-ai/arize/commit/67094cb3b4bc8e632b30982b37e1c6fb3cb44429))
- **spans:** `spans.annotate_spans` to `spans.annotate` ([#73168](https://github.com/Arize-ai/arize/issues/73168)) ([67094cb](https://github.com/Arize-ai/arize/commit/67094cb3b4bc8e632b30982b37e1c6fb3cb44429))

## [1.16.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.15.0...arize-js-sdk/v1.16.0) (2026-05-30)

### 🎁 New Features

- **projects:** support for project updates ([#72940](https://github.com/Arize-ai/arize/issues/72940)) ([92b70e6](https://github.com/Arize-ai/arize/commit/92b70e6073dab69679786adaf656c6c8e6d7fecb))

### ❔ Miscellaneous Chores

- promote annotation-queues, organizations, prompts, roles, spaces to BETA ([#72421](https://github.com/Arize-ai/arize/issues/72421)) ([745ee18](https://github.com/Arize-ai/arize/commit/745ee18a34b1b89f1b3a80d96a196c53ea838682))

## [1.15.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.14.0...arize-js-sdk/v1.15.0) (2026-05-27)

### 🎁 New Features

- **datasets:** add updateDataset function ([#72037](https://github.com/Arize-ai/arize/issues/72037)) ([25623b4](https://github.com/Arize-ai/arize/commit/25623b4ef59383c1cc68b24cd083ae6427f89945))

### 🐛 Bug Fixes

- raise AmbiguousNameError when multiple spaces share a name ([#72449](https://github.com/Arize-ai/arize/issues/72449)) ([6e71959](https://github.com/Arize-ai/arize/commit/6e71959db6b952aad77648532921355c028cfb98))
- **rest-api:** use base64 Relay global IDs in OpenAPI spec examples ([#71993](https://github.com/Arize-ai/arize/issues/71993)) ([5903e5b](https://github.com/Arize-ai/arize/commit/5903e5b6bea4b149906f1fc45eb7aa8993eac2c9)), closes [#71246](https://github.com/Arize-ai/arize/issues/71246)

## [1.14.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.13.0...arize-js-sdk/v1.14.0) (2026-05-14)

### 🎁 New Features

- add structured annotations to dataset examples and experiment runs responses ([#69284](https://github.com/Arize-ai/arize/issues/69284)) ([c32872e](https://github.com/Arize-ai/arize/commit/c32872e8dbcf482300e417fd2f110153c6244349))
- **datasets & experiments:** align dataset/experiment annotate endpoints to 202 empty body ([#70693](https://github.com/Arize-ai/arize/issues/70693)) ([7caad8e](https://github.com/Arize-ai/arize/commit/7caad8eba4dcf36f5c021ffd5f436cd13a9b4399))
- **spans:** add annotateSpans() for batch span annotation ([#71631](https://github.com/Arize-ai/arize/issues/71631)) ([7fff72c](https://github.com/Arize-ai/arize/commit/7fff72ca59750bb3cb7bcaa2f6001ac04538b3e6))
- Add users support ([#70278](https://github.com/Arize-ai/arize/issues/70278)) ([e94bccf](https://github.com/Arize-ai/arize/commit/e94bccf59686a3f8fc89bd449fb73049b6b6e903))

## [1.13.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.12.0...arize-js-sdk/v1.13.0) (2026-05-11)

### 🎁 New Features

- **api-keys:** extend GET /v2/api-keys with space_id and user_id filters ([#70697](https://github.com/Arize-ai/arize/issues/70697)) ([06dfc73](https://github.com/Arize-ai/arize/commit/06dfc73f9f3d7eb08c9d3c9435ff17d3462fa5e3))
- add run_experiment task type ([#70545](https://github.com/Arize-ai/arize/issues/70545)) ([2ed75b9](https://github.com/Arize-ai/arize/commit/2ed75b998fb90298575329f4a63c95435a9a74b2))

## [1.12.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.11.0...arize-js-sdk/v1.12.0) (2026-05-08)

### 🎁 New Features

- add SDK source identification via span attributes ([#70404](https://github.com/Arize-ai/arize/issues/70404)) ([b8ccabb](https://github.com/Arize-ai/arize/commit/b8ccabbcb3cb042d696b6009e170a74e3ad28a8d))

### 🐛 Bug Fixes

- **annotation-queues:** Update how "unset" behaviour works for annotation queues. ([#69699](https://github.com/Arize-ai/arize/issues/69699)) ([5c82539](https://github.com/Arize-ai/arize/commit/5c82539815c7f727fc6ee8b82a752fd2931ea5b9))

## [1.11.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.10.1...arize-js-sdk/v1.11.0) (2026-05-01)

### 🎁 New Features

- extend evaluators API for code evaluator configs ([#69121](https://github.com/Arize-ai/arize/issues/69121)) ([1d136e4](https://github.com/Arize-ai/arize/commit/1d136e4d7eb009212dfb872d67725266d12d6c66))

## [1.10.1](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.10.0...arize-js-sdk/v1.10.1) (2026-04-29)

### 🐛 Bug Fixes

- **experiments:** make ExperimentRun.output nullable, surface error field ([#67390](https://github.com/Arize-ai/arize/issues/67390)) ([#69695](https://github.com/Arize-ai/arize/issues/69695)) ([26ab10b](https://github.com/Arize-ai/arize/commit/26ab10b7bdfb57f2c18697675587e462ccbddfe6))

## [1.10.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.9.0...arize-js-sdk/v1.10.0) (2026-04-26)

#### 🎁 New Features

- **annotations:** add annotateDatasetExamples and annotateExperimentRuns ([#69279](https://github.com/Arize-ai/arize/issues/69279)) ([a0594b5](https://github.com/Arize-ai/arize/commit/a0594b5e737abe75551cccae109d34eb5ef2c0a0))
- **organizations:** add deleteOrganization to ax-client ([#69534](https://github.com/Arize-ai/arize/issues/69534)) ([ce5204d](https://github.com/Arize-ai/arize/commit/ce5204d0fa49256130ee886af51f0fbd05d8e0b2))
- **prompts:** API audit improvements ([#68525](https://github.com/Arize-ai/arize/issues/68525)) ([4583acc](https://github.com/Arize-ai/arize/commit/4583acc426e4e5d2491dc97117e13cb4d0050b36))
- **tasks:** add updateTask and deleteTask to JS/TS SDK ([#69116](https://github.com/Arize-ai/arize/issues/69116)) ([ff72ced](https://github.com/Arize-ai/arize/commit/ff72ced9d0b70d85bae5727fd00bb22d30df1caa))

### 🐛 Bug Fixes

- **rest_api:** proper schema for provider params ([#67787](https://github.com/Arize-ai/arize/issues/67787)) ([63108e4](https://github.com/Arize-ai/arize/commit/63108e4413681cfb702e51f2f6cdf65c52dbaa99))

## [1.9.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.8.0...arize-js-sdk/v1.9.0) (2026-04-22)

### 🎁 New Features

- add DatasetWithExampleIds response for dataset examples endpoints ([#68638](https://github.com/Arize-ai/arize/issues/68638)) ([8fb25bc](https://github.com/Arize-ai/arize/commit/8fb25bc1d72453f3fa2b804c528d9a1b02500862))
- update enum for optimization direction to include none ([#67047](https://github.com/Arize-ai/arize/issues/67047)) ([b948295](https://github.com/Arize-ai/arize/commit/b948295822a80a6c28a8fa2afa3a60e0176111b1))

## [1.8.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.7.0...arize-js-sdk/v1.8.0) (2026-04-17)

### 🎁 New Features

- **organizations:** add organizations module with list/get/create/update support ([#68644](https://github.com/Arize-ai/arize/issues/68644)) ([cdc825d](https://github.com/Arize-ai/arize/commit/cdc825d8675cbb36761e76e70d6995bc2883618f)), closes [#59168](https://github.com/Arize-ai/arize/issues/59168)

## [1.7.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.6.0...arize-js-sdk/v1.7.0) (2026-04-15)

### 🎁 New Features

- add restrictResource, unrestrictResource, and role binding operations ([#67234](https://github.com/Arize-ai/arize/issues/67234)) ([16c97c8](https://github.com/Arize-ai/arize/commit/16c97c868d49de5549a41d07521479cb25a752dc))
- **spaces:** add delete space support ([#68714](https://github.com/Arize-ai/arize/issues/68714)) ([9f09df0](https://github.com/Arize-ai/arize/commit/9f09df05753178b93acf91eedc065223733a2cb7))

### 📚 Documentation

- add js docs to client type ([#68151](https://github.com/Arize-ai/arize/issues/68151)) ([859baac](https://github.com/Arize-ai/arize/commit/859baac6b2a4e336c4444ffac29ff2e896d7c06e))
- add js docs to utils ([#68147](https://github.com/Arize-ai/arize/issues/68147)) ([e18bd33](https://github.com/Arize-ai/arize/commit/e18bd33af512ed1d9068fdd449ed77fb522fbe95))

## [1.6.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.5.0...arize-js-sdk/v1.6.0) (2026-04-03)

### 🎁 New Features

- Add annotation queue module to TS SDK ([#66428](https://github.com/Arize-ai/arize/issues/66428)) ([c5a48f5](https://github.com/Arize-ai/arize/commit/c5a48f5ba6c72dbac3ad231739117f5de636f4e2))

## [1.5.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.4.1...arize-js-sdk/v1.5.0) (2026-03-30)

### 🎁 New Features

- add name-or-ID resolution across JS SDK (mirrors Python SDK) ([#66418](https://github.com/Arize-ai/arize/issues/66418)) ([d3c55bc](https://github.com/Arize-ai/arize/commit/d3c55bce943ff7e6f4fe1d094690a4ed93514fd8))
- implement list spans ([#63735](https://github.com/Arize-ai/arize/issues/63735)) ([9510ea3](https://github.com/Arize-ai/arize/commit/9510ea3b381910468dcad028887ec6bdc6b1cf52))
- implement roles CRUD API ([#66241](https://github.com/Arize-ai/arize/issues/66241)) ([92d1cb1](https://github.com/Arize-ai/arize/commit/92d1cb145bd3460a7f94a84825a30c3197a1331a)), closes [#66233](https://github.com/Arize-ai/arize/issues/66233)
- add tasks and task-runs module to ax-client ([#65671](https://github.com/Arize-ai/arize/issues/65671)) ([de9545b](https://github.com/Arize-ai/arize/commit/de9545b57713805632db7458828768d9c330b911))

### 🐛 Bug Fixes

- address dependabot and code scanning security alerts ([#66426](https://github.com/Arize-ai/arize/issues/66426)) ([5eae40a](https://github.com/Arize-ai/arize/commit/5eae40ab235c50e4135ed7fefc6bec25d1a7724b))

### ❔ Miscellaneous Chores

- Add upgrade suggestion to SDK pre-release warnings ([#66879](https://github.com/Arize-ai/arize/issues/66879)) ([8c47f31](https://github.com/Arize-ai/arize/commit/8c47f31f1cac29121da13c9a9161a8493af4070d))

## [1.4.1](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.4.0...arize-js-sdk/v1.4.1) (2026-03-21)

### 💫 Code Refactoring

- **api-keys:** centralize ApiKeyStatus schema and update references ([#66333](https://github.com/Arize-ai/arize/issues/66333)) ([e32438d](https://github.com/Arize-ai/arize/commit/e32438d56098a25bd925c17ee262e0895e9f5ab6))

## [1.4.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.3.1...arize-js-sdk/v1.4.0) (2026-03-19)

### 🎁 New Features

- Implement evaluators API ([#65527](https://github.com/Arize-ai/arize/issues/65527)) ([bc137f6](https://github.com/Arize-ai/arize/commit/bc137f67bbcb3ab7aceebfb54f19b6d1a0686eaf)), closes [#59177](https://github.com/Arize-ai/arize/issues/59177)

## [1.3.1](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.3.0...arize-js-sdk/v1.3.1) (2026-03-18)

### 📚 Documentation

- improve formatting of client configuration priority description ([#65909](https://github.com/Arize-ai/arize/issues/65909)) ([fe4aa7c](https://github.com/Arize-ai/arize/commit/fe4aa7c36b647e010d7707a72af21f5134cd37dd))

## [1.3.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.2.0...arize-js-sdk/v1.3.0) (2026-03-17)

### 🎁 New Features

- **ai-integrations:** Add ai-integrations support to ax-client ([#65049](https://github.com/Arize-ai/arize/issues/65049)) ([148ea5c](https://github.com/Arize-ai/arize/commit/148ea5ce76795deec3e2faaf2f830cce0dd78f88)), closes [#59159](https://github.com/Arize-ai/arize/issues/59159)
- **api-keys:** API Keys Create/List/Delete ([#64924](https://github.com/Arize-ai/arize/issues/64924)) ([961b0dc](https://github.com/Arize-ai/arize/commit/961b0dce7d7750d39c4d74d3cf940c5c9cde0785))
- **prompts:** add prompts support to JS ax-client ([#65175](https://github.com/Arize-ai/arize/issues/65175)) ([466a4f3](https://github.com/Arize-ai/arize/commit/466a4f3ed69d8cc4270efe5d85c1d4b424626386))

### 🐛 Bug Fixes

- **sdk:** Exit early on authentication errors ([#65266](https://github.com/Arize-ai/arize/issues/65266)) ([55e4dee](https://github.com/Arize-ai/arize/commit/55e4dee7a7c8b15d75be6a72c091f062dd2811ab))
- Fix for ai-integrations and prompts in JS SDK ([#65798](https://github.com/Arize-ai/arize/issues/65798)) ([f95c790](https://github.com/Arize-ai/arize/commit/f95c7909ca600a9bc9dc3d0440b7bb9515fdcabf))
- **api-keys:** rename regenerate endpoint to refresh ([#65562](https://github.com/Arize-ai/arize/issues/65562)) ([36df84f](https://github.com/Arize-ai/arize/commit/36df84ff50fc77d121173cb449b49344e9b9dded))

## [1.2.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.1.0...arize-js-sdk/v1.2.0) (2026-02-20)

### 🎁 New Features

- Add camel cased exampleId for experiment runs ([#63550](https://github.com/Arize-ai/arize/issues/63550)) ([0ab4686](https://github.com/Arize-ai/arize/commit/0ab468637b048ba5be658a399f512484db988b17))

## [1.1.0](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.0.4...arize-js-sdk/v1.1.0) (2026-02-20)

### 🎁 New Features

- **ts-client:** Annotation configs ([#63326](https://github.com/Arize-ai/arize/issues/63326)) ([8b45238](https://github.com/Arize-ai/arize/commit/8b452381527c488341a333283275cb85f665cfea))

## [1.0.4](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.0.3...arize-js-sdk/v1.0.4) (2026-02-10)

### 📚 Documentation

- remove trailing ellipsis in installation command example ([#62588](https://github.com/Arize-ai/arize/issues/62588)) ([0f63026](https://github.com/Arize-ai/arize/commit/0f63026bdf701ef84133da87d2671ad96361a1b2))

## [1.0.3](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.0.2...arize-js-sdk/v1.0.3) (2026-02-06)

### 📚 Documentation

- refine dataset creation instructions ([#62350](https://github.com/Arize-ai/arize/issues/62350)) ([9961152](https://github.com/Arize-ai/arize/commit/9961152b32c87e6d4f1f3007529ec3eb67ba8c8e))

## [1.0.2](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.0.1...arize-js-sdk/v1.0.2) (2026-02-06)

### 📚 Documentation

- enhance developer experience emphasis in client description ([#62344](https://github.com/Arize-ai/arize/issues/62344)) ([0c14def](https://github.com/Arize-ai/arize/commit/0c14defdfc473f53562c79a7c2077801e1fbf646))

## [1.0.1](https://github.com/Arize-ai/arize/compare/arize-js-sdk/v1.0.0...arize-js-sdk/v1.0.1) (2026-02-06)

### 📚 Documentation

- Add doc change ([#62325](https://github.com/Arize-ai/arize/issues/62325)) ([17792c2](https://github.com/Arize-ai/arize/commit/17792c2c876607764580a98996dcab791378af45))

## 1.0.0 (2026-02-06)

### ⚠️ BREAKING CHANGES

- Initial release! ([#57744](https://github.com/Arize-ai/arize/issues/57744)) ([a0d8810](https://github.com/Arize-ai/arize/commit/a0d8810549b94c326dcd4b18b228ee7a69295a1c))
