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

  const text = await response.text();

  if (!response.ok) {
    throw new Error(`DeepSeek API error ${response.status}: ${text.slice(0, 300)}`);
  }

  let data: { choices?: { message?: { content?: string } }[]; usage?: { total_tokens?: number }; error?: { message?: string } };
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(`DeepSeek returned non-JSON response: ${text.slice(0, 200)}`);
  }

  if (data.error?.message) {
    throw new Error(`DeepSeek error: ${data.error.message}`);
  }

  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error(`DeepSeek returned empty content. Response: ${text.slice(0, 200)}`);
  }

  return {
    content,
    tokensUsed: data.usage?.total_tokens ?? 0,
  };
}
