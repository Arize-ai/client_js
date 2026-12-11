import { describe, expect, it, vi } from "vitest";
import type { ArizeClient } from "../../types";
import { createRoleBinding } from "../createRoleBinding";
import { transformRoleBinding } from "../utils";
import { mockRoleBinding } from "./fixtures";

describe("transformRoleBinding", () => {
  it("should transform snake_case fields and dates", () => {
    const binding = transformRoleBinding(mockRoleBinding);
    expect(binding).toEqual({
      id: mockRoleBinding.id,
      roleId: mockRoleBinding.role_id,
      userId: mockRoleBinding.user_id,
      resourceType: mockRoleBinding.resource_type,
      resourceId: mockRoleBinding.resource_id,
      createdAt: new Date(mockRoleBinding.created_at),
      updatedAt: new Date(mockRoleBinding.updated_at),
    });
  });

  it("should convert created_at and updated_at strings to Date instances", () => {
    const binding = transformRoleBinding(mockRoleBinding);
    expect(binding.createdAt).toBeInstanceOf(Date);
    expect(binding.updatedAt).toBeInstanceOf(Date);
  });

  it("preserves prompt resource bindings", () => {
    const binding = transformRoleBinding({
      ...mockRoleBinding,
      resource_type: "PROMPT",
      resource_id: "prompt-id",
    });
    expect(binding.resourceType).toBe("PROMPT");
    expect(binding.resourceId).toBe("prompt-id");
  });
});

describe("createRoleBinding", () => {
  it("creates a prompt role binding", async () => {
    const post = vi.fn().mockResolvedValue({
      data: {
        ...mockRoleBinding,
        resource_type: "PROMPT",
        resource_id: "prompt-id",
      },
    });
    const client = { POST: post } as unknown as ArizeClient;
    const binding = await createRoleBinding({
      client,
      userId: "user-id",
      roleId: "role-id",
      resourceType: "PROMPT",
      resourceId: "prompt-id",
    });
    expect(post).toHaveBeenCalledWith("/v2/role-bindings", {
      body: {
        user_id: "user-id",
        role_id: "role-id",
        resource_type: "PROMPT",
        resource_id: "prompt-id",
      },
    });
    expect(binding.resourceType).toBe("PROMPT");
  });
});
