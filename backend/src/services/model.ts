import type { Response } from 'express';

interface ModelMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export async function callModel(
  messages: ModelMessage[],
  stream: boolean = false,
  res?: Response
): Promise<string | void> {
  const baseUrl = process.env.MODEL_BASE_URL || 'http://127.0.0.1:4000/v1';
  const modelName = process.env.MODEL_NAME || 'deepseek-v4-pro';
  const apiKey = process.env.MODEL_API_KEY || '';

  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: modelName,
        messages: messages,
        stream: stream,
        temperature: 0.7,
        max_tokens: 1000
      })
    });

    if (!response.ok) {
      throw new Error(`Model API error: ${response.status} ${response.statusText}`);
    }

    if (stream && res) {
      // 流式响应
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error('No reader available');
      }

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n').filter(line => line.trim() !== '');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') {
              res.write('data: [DONE]\n\n');
              continue;
            }

            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices[0]?.delta?.content;
              if (content) {
                res.write(`data: ${JSON.stringify({ content })}\n\n`);
              }
            } catch (e) {
              // Skip invalid JSON
            }
          }
        }
      }

      res.end();
    } else {
      // 非流式响应
      const data = await response.json();
      return data.choices[0]?.message?.content || '';
    }
  } catch (error) {
    console.error('Model call error:', error);
    throw error;
  }
}

export async function checkModelHealth(): Promise<boolean> {
  try {
    const baseUrl = process.env.MODEL_BASE_URL || 'http://127.0.0.1:4000/v1';
    const response = await fetch(`${baseUrl}/models`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${process.env.MODEL_API_KEY || ''}`
      }
    });
    return response.ok;
  } catch (error) {
    return false;
  }
}
