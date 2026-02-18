const DEEPSEEK_BASE_URL = "https://api.deepseek.com";

interface DeepSeekMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface DeepSeekParams {
  messages: DeepSeekMessage[];
  maxTokens?: number;
  temperature?: number;
  jsonMode?: boolean;
}

interface DeepSeekResponse {
  content: string;
  tokensUsed: number;
}

export async function callDeepSeek(
  params: DeepSeekParams
): Promise<DeepSeekResponse> {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    throw new Error("DEEPSEEK_API_KEY is not configured");
  }

  const response = await fetch(`${DEEPSEEK_BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages: params.messages,
      max_tokens: params.maxTokens ?? 1500,
      temperature: params.temperature ?? 0.3,
      response_format: params.jsonMode
        ? { type: "json_object" }
        : undefined,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`DeepSeek API error ${response.status}: ${errorText}`);
  }

  const data = await response.json();
  return {
    content: data.choices[0].message.content,
    tokensUsed: data.usage?.total_tokens ?? 0,
  };
}
