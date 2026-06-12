import { useState, useRef, useEffect } from 'react';
import type { ChatMessage, NodeKnowledge } from '../types';

interface ChatPanelProps {
  messages: ChatMessage[];
  currentNode: NodeKnowledge | null;
  onSendMessage: (message: string) => void;
  onQuestionClick: (question: string) => void;
  onGenerateSummary: () => void;
  canGenerateSummary: boolean;
  isLoading: boolean;
}

export default function ChatPanel({
  messages,
  currentNode,
  onSendMessage,
  onQuestionClick,
  onGenerateSummary,
  canGenerateSummary,
  isLoading
}: ChatPanelProps) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md flex flex-col h-full">
      {/* 消息区域 */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.length === 0 && currentNode && (
          <div className="text-center py-8">
            <p className="text-gray-500 mb-6">欢迎来到 {currentNode.title} 节点</p>

            {/* 推荐追问 */}
            <div className="space-y-2">
              <p className="text-sm text-gray-600 mb-3">推荐追问：</p>
              {currentNode.suggestedQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => onQuestionClick(question)}
                  disabled={isLoading}
                  className="block w-full text-left px-4 py-3 bg-bg-light hover:bg-red-50 border border-gray-200 rounded-lg text-gray-700 transition-colors disabled:opacity-50"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg px-4 py-3 ${
                message.role === 'user'
                  ? 'bg-red-accent text-white'
                  : 'bg-bg-light text-gray-800 border border-gray-200'
              }`}
            >
              <div className="whitespace-pre-wrap">{message.content}</div>
              {message.role === 'assistant' && message.nodeId && (
                <div className="text-xs mt-2 pt-2 border-t border-gray-300 text-gray-600">
                  基于：{currentNode?.title}
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-bg-light rounded-lg px-4 py-3 border border-gray-200">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 输入区域 */}
      <div className="border-t border-gray-200 p-4">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="输入你的问题..."
            disabled={isLoading || !currentNode}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-accent disabled:bg-gray-100"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim() || !currentNode}
            className="px-6 py-2 bg-red-accent text-white rounded-lg hover:bg-red-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            发送
          </button>
          <button
            type="button"
            onClick={onGenerateSummary}
            disabled={!canGenerateSummary || isLoading}
            className="px-6 py-2 bg-gold text-white rounded-lg hover:bg-yellow-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
          >
            学习小结
          </button>
        </form>
      </div>
    </div>
  );
}
