import { describe, expect, it } from "vitest";
import type { RawSpace } from "../../types/internal";
import { transformSpace } from "../utils";
import { mockSpace } from "./fixtures";

describe("transformSpace", () => {
  it("maps the space response to the public shape", () => {
    const expectedResult = {
      id: mockSpace.id,
      organizationId: mockSpace.organization_id,
      name: mockSpace.name,
      description: mockSpace.description,
      isPrivate: mockSpace.is_private,
      createdAt: new Date(mockSpace.created_at),
      mlModelsEnabled: mockSpace.ml_models_enabled,
      gradientStartColor: mockSpace.gradient_start_color,
      gradientEndColor: mockSpace.gradient_end_color,
      defaultLlmIntegration: null,
      defaultAgentRuntime: null,
    };
    const space = transformSpace(mockSpace);
    expect(space).toStrictEqual(expectedResult);
  });

  it("accepts a space response without organization_id", () => {
    const { organization_id: _organizationId, ...legacySpace } = mockSpace;
    const space = transformSpace(legacySpace as RawSpace);
    expect(space.id).toBe(mockSpace.id);
    expect(space.organizationId).toBeUndefined();
  });
});
