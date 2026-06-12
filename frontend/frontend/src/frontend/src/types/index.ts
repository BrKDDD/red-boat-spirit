// 节点知识库数据结构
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

// 聊天消息
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  nodeId?: string;
  timestamp: number;
}

// 应用状态
export interface AppState {
  currentNodeId: string | null;
  visitedNodeIds: string[];
  messages: ChatMessage[];
  modelStatus: 'connected' | 'disconnected' | 'error';
}
