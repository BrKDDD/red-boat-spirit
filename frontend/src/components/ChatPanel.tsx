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
    <aside style={{
      width: '400px',
      background: 'linear-gradient(180deg, #2a0000 0%, #1a0000 100%)',
      borderLeft: '3px solid #FFD700',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{
        background: 'linear-gradient(90deg, #8B1A1A, #C8232C)',
        padding: '20px',
        borderBottom: '2px solid #FFD700',
        color: '#fff',
        fontSize: '20px',
        fontWeight: 'bold',
        textAlign: 'center'
      }}>
        💬 智能导览
      </div>

      <div style={{
        flex: 1,
        padding: '20px',
        overflowY: 'auto'
      }}>
        {messages.length === 0 && currentNode && (
          <div style={{ textAlign: 'center', paddingTop: '40px' }}>
            <div style={{ fontSize: '60px', marginBottom: '20px' }}>🎯</div>
            <p style={{ color: '#FFE4B5', marginBottom: '30px', fontSize: '16px', fontWeight: 'bold' }}>
              欢迎来到 {currentNode.title} 节点
            </p>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              marginBottom: '20px'
            }}>
              <div style={{ height: '1px', width: '40px', background: '#FFD700' }}></div>
              <p style={{ color: '#FFD700', fontSize: '14px', fontWeight: 'bold' }}>💡 推荐追问</p>
              <div style={{ height: '1px', width: '40px', background: '#FFD700' }}></div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {currentNode.suggestedQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => onQuestionClick(question)}
                  disabled={isLoading}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '15px 20px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: '2px solid rgba(255, 215, 0, 0.3)',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '14px',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 215, 0, 0.1)';
                    e.currentTarget.style.borderColor = '#FFD700';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.borderColor = 'rgba(255, 215, 0, 0.3)';
                  }}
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
            style={{
              display: 'flex',
              justifyContent: message.role === 'user' ? 'flex-end' : 'flex-start',
              marginBottom: '15px'
            }}
          >
            <div style={{
              maxWidth: '85%',
              padding: '15px 20px',
              borderRadius: '12px',
              background: message.role === 'user'
                ? 'linear-gradient(135deg, #C8232C, #8B1A1A)'
                : '#fff',
              color: message.role === 'user' ? '#fff' : '#333',
              border: message.role === 'assistant' ? '2px solid rgba(255, 215, 0, 0.3)' : 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
            }}>
              <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.8' }}>{message.content}</div>
              {message.role === 'assistant' && message.nodeId && (
                <div style={{
                  fontSize: '12px',
                  marginTop: '10px',
                  paddingTop: '10px',
                  borderTop: '1px solid rgba(255, 215, 0, 0.2)',
                  color: '#999',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px'
                }}>
                  <span style={{ color: '#FFD700' }}>🎯</span>
                  <span>基于：{currentNode?.title}</span>
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div style={{
              background: '#fff',
              padding: '15px 20px',
              borderRadius: '12px',
              border: '2px solid rgba(255, 215, 0, 0.3)'
            }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <div className="w-2.5 h-2.5 bg-red-600 rounded-full animate-bounce"></div>
                <div className="w-2.5 h-2.5 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2.5 h-2.5 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div style={{
        padding: '20px',
        background: 'rgba(139, 26, 26, 0.3)',
        borderTop: '2px solid rgba(255, 215, 0, 0.3)'
      }}>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="输入你的问题..."
            disabled={isLoading}
            style={{
              width: '100%',
              padding: '15px',
              border: '2px solid #FFD700',
              borderRadius: '8px',
              background: 'rgba(255, 255, 255, 0.1)',
              color: '#fff',
              fontSize: '14px',
              marginBottom: '10px',
              outline: 'none'
            }}
          />
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              style={{
                flex: 1,
                padding: '12px',
                border: 'none',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #C8232C, #8B1A1A)',
                color: '#fff',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '14px',
                opacity: (isLoading || !input.trim()) ? 0.5 : 1
              }}
            >
              发送
            </button>
            <button
              type="button"
              onClick={onGenerateSummary}
              disabled={!canGenerateSummary || isLoading}
              style={{
                padding: '12px 20px',
                border: 'none',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #FFD700, #FFA500)',
                color: '#8B1A1A',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              小结
            </button>
          </div>
        </form>
      </div>
    </aside>
  );
}
