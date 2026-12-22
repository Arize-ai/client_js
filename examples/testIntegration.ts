import { testIntegration } from "../src/integrations";

(async () => {
  try {
    const outcome = await testIntegration({
      integration: "My saved OpenAI integration",
      space: "My space",
      model: "gpt-4o-mini",
    });
    // eslint-disable-next-line no-console
    console.log(
      outcome.success ? "Provider accepted the test" : outcome.errorMessage,
    );
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error testing the saved integration:", error);
  }
})();
