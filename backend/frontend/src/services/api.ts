const API_BASE_URL = 'http://127.0.0.1:3001/api';

export async function getNodes() {
  const response = await fetch(`${API_BASE_URL}/nodes`);
  return response.json();
}

export async function introduceNode(nodeId: string, onChunk: (text: string) => void) {
  const response = await fetch(`${API_BASE_URL}/introduce`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nodeId })
  });

  await handleStreamResponse(response, onChunk);
}

export async function sendMessage(
  message: string,
  nodeId: string,
  conversationHistory: Array<{ role: string; content: string }>,
  onChunk: (text: string) => void
) {
  const response = await fetch(`${API_BASE_URL}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, nodeId, conversationHistory })
  });

  await handleStreamResponse(response, onChunk);
}

export async function generateSummary(
  visitedNodes: string[],
  conversationHistory: Array<{ role: string; content: string }>,
  onChunk: (text: string) => void
) {
  const response = await fetch(`${API_BASE_URL}/summary`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ visitedNodes, conversationHistory })
  });

  await handleStreamResponse(response, onChunk);
}

export async function checkModelHealth() {
  try {
    const response = await fetch(`${API_BASE_URL}/model/health`);
    const data = await response.json();
    return data.status === 'connected';
  } catch {
    return false;
  }
}

async function handleStreamResponse(response: Response, onChunk: (text: string) => void) {
  const reader = response.body?.getReader();
  const decoder = new TextDecoder();

  if (!reader) throw new Error('No reader available');

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value, { stream: true });
    const lines = chunk.split('\n').filter(line => line.trim() !== '');

    for (const line of lines) {
      if (line.startsWith('data: ')) {
        const data = line.slice(6);
        if (data === '[DONE]') continue;

        try {
          const parsed = JSON.parse(data);
          if (parsed.content) {
            onChunk(parsed.content);
          }
        } catch {
          // Skip invalid JSON
        }
      }
    }
  }
}
