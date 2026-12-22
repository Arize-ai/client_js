/**
 * Runs against the Arize API with ARIZE_API_KEY and ARIZE_TEST_SPACE_NAME.
 * The selected space must have access to remote evaluator integrations.
 */
import { randomUUID } from "node:crypto";
import { describe, expect, it } from "vitest";
import { createClient } from "../../client";
import { NotFoundError } from "../../errors";
import {
  createIntegration,
  deleteIntegration,
  getIntegration,
  listIntegrations,
  updateIntegration,
} from "..";

const apiKey = process.env.ARIZE_API_KEY;
const spaceName = process.env.ARIZE_TEST_SPACE_NAME;
const shouldRun = Boolean(apiKey && spaceName);

describe.skipIf(!shouldRun)("evaluator integrations (integration)", () => {
  it("manages a remote evaluator integration in the test space", async () => {
    const client = createClient({ apiKey });
    const space = spaceName!;
    const name = `sdk-test-evaluator-${randomUUID()}`;
    const created = await createIntegration({
      client,
      type: "EVALUATOR",
      name,
      config: {
        endpoint: "https://example.com/evaluate",
        inputSchema: { type: "object" },
      },
    });
    const lookup = {
      client,
      integration: name,
      type: "EVALUATOR",
      space,
    } as const;
    try {
      const explicit = await listIntegrations({
        client,
        type: "EVALUATOR",
        name,
        space,
      });
      expect(explicit.data.map((item) => item.id)).toEqual([created.id]);
      const defaultPage = await listIntegrations({ client, name, space });
      expect(defaultPage.data).toHaveLength(0);
      expect((await getIntegration(lookup)).id).toBe(created.id);
      const updated = await updateIntegration({
        ...lookup,
        description: "Updated evaluator",
      });
      expect(updated).toMatchObject({
        id: created.id,
        description: "Updated evaluator",
      });
    } finally {
      await deleteIntegration({ client, integration: created.id });
    }
    await expect(
      getIntegration({ client, integration: created.id }),
    ).rejects.toBeInstanceOf(NotFoundError);
  }, 60_000);
});
