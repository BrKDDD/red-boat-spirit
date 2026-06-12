export interface NodeKnowledge {
  id: string;
  title: string;
  period: string;
  summary: string;
  facts: string[];
  spirit: string[];
  sources: string[];
  suggestedQuestions: string[];
  image: string;
}

export interface ChatRequest {
  message: string;
  nodeId: string;
  conversationHistory?: Array<{
    role: 'user' | 'assistant';
    content: string;
  }>;
}

export interface SummaryRequest {
  visitedNodes: string[];
  conversationHistory: Array<{
    role: 'user' | 'assistant';
    content: string;
  }>;
}
