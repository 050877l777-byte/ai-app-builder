import { describe, it, expect, beforeAll } from "vitest";
import { invokeNvidiaLLM } from "./nvidia-nim";

describe("Nvidia NIM API Integration", () => {
  beforeAll(() => {
    if (!process.env.NVIDIA_API_KEY) {
      console.warn("NVIDIA_API_KEY not set, skipping Nvidia NIM tests");
    }
  });

  it("should successfully invoke Nvidia NIM API with Gemma model", async () => {
    if (!process.env.NVIDIA_API_KEY) {
      console.log("Skipping test: NVIDIA_API_KEY not configured");
      return;
    }

    try {
      const response = await invokeNvidiaLLM(
        [
          {
            role: "system",
            content: "You are a helpful assistant. Respond with a single word.",
          },
          { role: "user", content: "Say hello" },
        ],
        "google/gemma-4-31b-it",
        256,
        0.7,
        0.9
      );

      expect(response).toBeDefined();
      expect(response.choices).toBeDefined();
      expect(response.choices.length).toBeGreaterThan(0);
      expect(response.choices[0].message.content).toBeDefined();
      expect(response.choices[0].message.content.length).toBeGreaterThan(0);

      console.log("✅ Nvidia NIM API test passed");
      console.log("Response:", response.choices[0].message.content);
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : String(error);
      console.error("❌ Nvidia NIM API test failed:", errorMsg);
      
      // If it's an auth error, the credentials are invalid
      if (errorMsg.includes("401") || errorMsg.includes("Unauthorized")) {
        throw new Error("Invalid NVIDIA_API_KEY - please check your credentials");
      }
      
      throw error;
    }
  });

  it("should handle JSON generation for app structure", async () => {
    if (!process.env.NVIDIA_API_KEY) {
      console.log("Skipping test: NVIDIA_API_KEY not configured");
      return;
    }

    try {
      const response = await invokeNvidiaLLM(
        [
          {
            role: "system",
            content:
              'You are a JSON generator. Return only valid JSON with keys "name" and "type".',
          },
          { role: "user", content: 'Generate: {"name": "test", "type": "app"}' },
        ],
        "google/gemma-4-31b-it",
        512,
        0.2,
        0.9
      );

      expect(response.choices[0].message.content).toBeDefined();
      
      // Try to parse as JSON
      const content = response.choices[0].message.content;
      // Extract JSON from potential markdown code blocks
      const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
      const jsonStr = jsonMatch ? jsonMatch[1] : content;
      
      const parsed = JSON.parse(jsonStr);
      expect(parsed).toBeDefined();

      console.log("✅ JSON generation test passed");
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : String(error);
      console.error("❌ JSON generation test failed:", errorMsg);
      throw error;
    }
  });
});
