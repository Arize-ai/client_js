import { describe, expect, it, vi } from "vitest";
import { createAiIntegration } from "../createAiIntegration";
import { listAiIntegrations } from "../listAiIntegrations";
import { transformAiIntegration } from "../utils";
import { mockAiIntegration } from "./fixtures";

const accountId = "0123456789abcdef0123456789abcdef";
const rawCloudflare = {
  ...mockAiIntegration,
  provider: "CLOUDFLARE" as const,
  provider_metadata: { kind: "CLOUDFLARE" as const, account_id: accountId },
};

describe("Decision-Judge-only AI integrations", () => {
  it("listAiIntegrations sends the provider filter", async () => {
    const GET = vi.fn().mockResolvedValue({
      data: {
        ai_integrations: [],
        pagination: { has_more: false, next_cursor: null },
      },
      error: undefined,
    });

    await listAiIntegrations({
      client: { GET } as never,
      provider: "PERPLEXITY",
    });

    expect(GET.mock.lastCall![1].params.query.provider).toBe("PERPLEXITY");
  });

  it("createAiIntegration sends Cloudflare provider metadata", async () => {
    const POST = vi.fn().mockResolvedValue({
      data: rawCloudflare,
      error: undefined,
    });

    const result = await createAiIntegration({
      client: { POST } as never,
      name: "cloudflare",
      provider: "CLOUDFLARE",
      apiKey: "cf-token",
      providerMetadata: { kind: "CLOUDFLARE", account_id: accountId },
    });

    const body = POST.mock.lastCall![1].body;
    expect(body.provider).toBe("CLOUDFLARE");
    expect(body.provider_metadata).toEqual({
      kind: "CLOUDFLARE",
      account_id: accountId,
    });
    expect(result.providerMetadata).toEqual({
      kind: "CLOUDFLARE",
      account_id: accountId,
    });
  });

  it("transformAiIntegration keeps Cloudflare provider metadata", () => {
    expect(transformAiIntegration(rawCloudflare).providerMetadata).toEqual({
      kind: "CLOUDFLARE",
      account_id: accountId,
    });
  });
});
