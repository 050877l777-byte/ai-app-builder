import { 
  generateAppWithNIM, 
  generateChatResponseWithNIM, 
  processChatModificationWithNIM 
} from "./nvidia-nim";

export interface AppGenerationPrompt {
  prompt: string;
  projectName?: string;
}

export interface GeneratedApp {
  name: string;
  description: string;
  pages: Array<{
    id: string;
    name: string;
    title: string;
    description: string;
    layout: string;
    components: string[];
  }>;
  components: Array<{
    id: string;
    name: string;
    type: string;
    props: Record<string, any>;
    children?: string[];
  }>;
  config: {
    theme: string;
    colors: Record<string, string>;
    typography: Record<string, any>;
  };
}

export interface ChatModificationResponse {
  action: string;
  target: string;
  changes: Record<string, any>;
  description: string;
}

/**
 * Generate a complete app structure from a text prompt using Nvidia NIM
 */
export async function generateAppFromPrompt(input: AppGenerationPrompt): Promise<GeneratedApp> {
  try {
    const jsonStr = await generateAppWithNIM(input.prompt, input.projectName);
    const parsed = JSON.parse(jsonStr) as GeneratedApp;
    return parsed;
  } catch (error) {
    console.error("Failed to generate app from prompt with NIM:", error);
    const errorMsg = error instanceof Error ? error.message : "Unknown error";
    throw new Error(`Failed to generate app: ${errorMsg}`);
  }
}

/**
 * Process chat message and generate modifications to project config using Nvidia NIM
 */
export async function processChatModification(
  userMessage: string,
  currentConfig: any
): Promise<ChatModificationResponse> {
  try {
    const jsonStr = await processChatModificationWithNIM(userMessage, currentConfig);
    const parsed = JSON.parse(jsonStr) as ChatModificationResponse;
    return parsed;
  } catch (error) {
    console.error("Failed to process chat modification with NIM:", error);
    const errorMsg = error instanceof Error ? error.message : "Unknown error";
    throw new Error(`Failed to process modification: ${errorMsg}`);
  }
}

/**
 * Generate a conversational response for chat using Nvidia NIM
 */
export async function generateChatResponse(userMessage: string, context: string): Promise<string> {
  try {
    return await generateChatResponseWithNIM(userMessage, context);
  } catch (error) {
    console.error("Failed to generate chat response with NIM:", error);
    return "I encountered an error processing your request with Nvidia NIM. Please try again.";
  }
}
