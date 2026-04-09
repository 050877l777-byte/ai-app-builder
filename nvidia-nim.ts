import { ENV } from "./env";

export type NvidiaModel = "google/gemma-2-27b-it" | "nvidia/llama-3.1-nemotron-ultra-253b-v1" | "meta/llama-3.1-405b-instruct";

export interface NvidiaMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface NvidiaRequest {
  model: NvidiaModel;
  messages: NvidiaMessage[];
  max_tokens?: number;
  temperature?: number;
  top_p?: number;
  stream?: boolean;
}

export interface NvidiaResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

/**
 * Invoke Nvidia NIM API for chat completions
 * Supports multiple models: Gemma, Llama, and other Nvidia NIM models
 */
export async function invokeNvidiaLLM(
  messages: NvidiaMessage[],
  model: NvidiaModel = "google/gemma-2-27b-it",
  maxTokens: number = 4096,
  temperature: number = 0.7,
  topP: number = 0.9
): Promise<NvidiaResponse> {
  if (!ENV.nvidiaApiKey) {
    throw new Error("NVIDIA_API_KEY is not configured");
  }

  const payload: NvidiaRequest = {
    model,
    messages,
    max_tokens: maxTokens,
    temperature,
    top_p: topP,
    stream: false,
  };

  try {
    const response = await fetch(ENV.nvidiaApiUrl, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${ENV.nvidiaApiKey}`,
        "Accept": "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Nvidia NIM API failed: ${response.status} ${response.statusText} - ${errorText}`
      );
    }

    const data = (await response.json()) as NvidiaResponse;
    return data;
  } catch (error) {
    console.error("Failed to invoke Nvidia NIM API:", error);
    throw error;
  }
}

/**
 * Generate app structure from a natural language prompt using Nvidia NIM
 */
export async function generateAppWithNIM(prompt: string, appName: string = "My App"): Promise<string> {
  const systemPrompt = `You are an expert UI/UX designer and app architect. Generate a complete, production-ready app structure based on user prompts.

Return ONLY valid JSON (no markdown, no code blocks) with this exact structure:
{
  "name": "App Name",
  "description": "Brief description",
  "pages": [
    {
      "id": "page-1",
      "name": "home",
      "title": "Home",
      "description": "Landing page",
      "layout": "flex flex-col gap-4 p-6",
      "components": ["hero", "features", "cta"]
    }
  ],
  "components": [
    {
      "id": "hero",
      "name": "Hero Section",
      "type": "section",
      "props": {
        "title": "Welcome",
        "subtitle": "Build amazing apps",
        "bgColor": "#000000"
      },
      "children": []
    }
  ],
  "config": {
    "theme": "dark",
    "colors": {
      "primary": "#D7FF00",
      "secondary": "#1a1a1a",
      "background": "#000000",
      "foreground": "#ffffff"
    },
    "typography": {
      "fontFamily": "Inter, sans-serif",
      "fontSize": {
        "xs": "12px",
        "sm": "14px",
        "base": "16px",
        "lg": "18px",
        "xl": "20px"
      }
    }
  }
}

Create a functional, complete app structure. Include at least 2-3 pages, 5-8 reusable components, proper layout and styling, real content and copy, and modern clean design.`;

  const userPrompt = `Create an app based on this description: "${prompt}"

App name should be: "${appName}"

Generate the complete JSON structure now.`;

  const response = await invokeNvidiaLLM(
    [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    "google/gemma-2-27b-it",
    4096,
    0.7,
    0.9
  );

  const content = response.choices[0]?.message?.content || "{}";
  
  // Extract JSON from response (handle markdown code blocks if present)
  let jsonStr = typeof content === "string" ? content : JSON.stringify(content);
  if (typeof jsonStr === "string") {
    const jsonMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    if (jsonMatch) {
      jsonStr = jsonMatch[1];
    }
  }

  return jsonStr;
}

/**
 * Process chat message and generate AI response using Nvidia NIM
 */
export async function generateChatResponseWithNIM(
  userMessage: string,
  context: string = ""
): Promise<string> {
  const systemPrompt = `You are a helpful AI assistant for an app builder platform. Help users create and modify their applications. Be concise and supportive.`;

  const messages: NvidiaMessage[] = [
    { role: "system", content: systemPrompt },
  ];

  if (context) {
    messages.push({ role: "user", content: `Context: ${context}` });
  }

  messages.push({ role: "user", content: userMessage });

  const response = await invokeNvidiaLLM(
    messages,
    "google/gemma-2-27b-it",
    2048,
    0.7,
    0.9
  );

  return response.choices[0]?.message?.content || "I'm ready to help. What would you like to modify?";
}

/**
 * Process chat message and generate modifications to project config using Nvidia NIM
 */
export async function processChatModificationWithNIM(
  userMessage: string,
  currentConfig: any
): Promise<string> {
  const configStr = JSON.stringify(currentConfig, null, 2);
  const systemPrompt = `You are an expert app builder AI assistant. Analyze user requests and generate precise modifications to app configurations.

Current app config:
${configStr}

Return ONLY valid JSON with this structure:
{
  "action": "add|modify|remove|reorder",
  "target": "pages|components|config|styling",
  "changes": {},
  "description": "What was changed"
}

Be specific and actionable.`;

  const response = await invokeNvidiaLLM(
    [
      { role: "system", content: systemPrompt },
      { role: "user", content: userMessage },
    ],
    "google/gemma-2-27b-it",
    2048,
    0.2,
    0.9
  );

  const content = response.choices[0]?.message?.content || "{}";
  
  // Extract JSON from response
  let jsonStr = typeof content === "string" ? content : JSON.stringify(content);
  if (typeof jsonStr === "string") {
    const jsonMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    if (jsonMatch) {
      jsonStr = jsonMatch[1];
    }
  }

  return jsonStr;
}

/**
 * Generate code using the code-specialized Nvidia NIM model
 */
export async function generateCodeWithNIM(
  prompt: string,
  context: string = ""
): Promise<string> {
  const systemPrompt = `You are an expert code generation AI. Generate clean, production-ready code based on user requirements. Return only the code without explanations or markdown blocks.`;

  const messages: NvidiaMessage[] = [
    { role: "system", content: systemPrompt },
  ];

  if (context) {
    messages.push({ role: "user", content: `Context: ${context}` });
  }

  messages.push({ role: "user", content: prompt });

  const response = await invokeNvidiaLLM(
    messages,
    "nvidia/llama-3.1-nemotron-ultra-253b-v1",
    4096,
    0.2, // Lower temperature for code generation
    0.9
  );

  return response.choices[0]?.message?.content || "";
}
