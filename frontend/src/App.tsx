import { useState, useEffect } from 'react';
import StatusBar from './components/StatusBar';
import NodeTimeline from './components/NodeTimeline';
import NodeDetail from './components/NodeDetail';
import ChatPanel from './components/ChatPanel';
import { nodesData } from './data/nodes';
import { introduceNode, sendMessage, generateSummary, checkModelHealth } from './services/api';
import type { ChatMessage, NodeKnowledge } from './types';
import './index.css';

function App() {
  const [currentNodeId, setCurrentNodeId] = useState<string | null>(null);
  const [visitedNodeIds, setVisitedNodeIds] = useState<string[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [modelStatus, setModelStatus] = useState<'connected' | 'disconnected' | 'error'>('disconnected');
  const [isLoading, setIsLoading] = useState(false);

  const currentNode = currentNodeId ? nodesData.find(n => n.id === currentNodeId) : null;

  // 检查模型健康状态
  useEffect(() => {
    const checkHealth = async () => {
      try {
        const isHealthy = await checkModelHealth();
        setModelStatus(isHealthy ? 'connected' : 'disconnected');
      } catch {
        setModelStatus('error');
      }
    };

    checkHealth();
    const interval = setInterval(checkHealth, 30000); // 每30秒检查一次

    return () => clearInterval(interval);
  }, []);

  // 切换节点
  const handleNodeClick = async (nodeId: string) => {
    setCurrentNodeId(nodeId);

    // 标记为已访问
    if (!visitedNodeIds.includes(nodeId)) {
      setVisitedNodeIds([...visitedNodeIds, nodeId]);
    }

    // 清空当前消息，不自动触发介绍
    setMessages([]);
  };

  // 发送消息
  const handleSendMessage = async (userMessage: string) => {
    if (!currentNodeId) return;

    // 添加用户消息
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: userMessage,
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const conversationHistory = messages.map(m => ({
        role: m.role,
        content: m.content
      }));

      let fullContent = '';
      const assistantMsgId = (Date.now() + 1).toString();

      await sendMessage(userMessage, currentNodeId, conversationHistory, (chunk) => {
        fullContent += chunk;
        setMessages(prev => {
          const filtered = prev.filter(m => m.id !== assistantMsgId);
          return [...filtered, {
            id: assistantMsgId,
            role: 'assistant',
            content: fullContent,
            nodeId: currentNodeId,
            timestamp: Date.now()
          }];
        });
      });
    } catch (error) {
      console.error('Send message error:', error);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: '抱歉，智能体服务暂时不可用，请检查本地模型服务是否启动。',
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMsg]);
      setModelStatus('error');
    } finally {
      setIsLoading(false);
    }
  };

  // 点击推荐追问
  const handleQuestionClick = (question: string) => {
    handleSendMessage(question);
  };

  // 生成学习小结
  const handleGenerateSummary = async () => {
    if (visitedNodeIds.length < 2) {
      alert('请至少访问 2 个节点后再生成学习小结');
      return;
    }

    setIsLoading(true);

    try {
      const conversationHistory = messages.map(m => ({
        role: m.role,
        content: m.content
      }));

      let fullContent = '';
      const summaryMsgId = Date.now().toString();

      await generateSummary(visitedNodeIds, conversationHistory, (chunk) => {
        fullContent += chunk;
        setMessages(prev => {
          const filtered = prev.filter(m => m.id !== summaryMsgId);
          return [...filtered, {
            id: summaryMsgId,
            role: 'assistant',
            content: `📝 学习小结\n\n${fullContent}`,
            timestamp: Date.now()
          }];
        });
      });
    } catch (error) {
      console.error('Generate summary error:', error);
      alert('生成学习小结失败，请稍后重试');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: 'linear-gradient(135deg, #1a0000 0%, #4a0000 50%, #1a0000 100%)'
    }}>
      <StatusBar
        modelStatus={modelStatus}
        currentNodeTitle={currentNode?.title || null}
      />

      <div style={{
        display: 'flex',
        flex: 1,
        overflow: 'hidden',
        maxWidth: '1800px',
        margin: '0 auto',
        width: '100%'
      }}>
        <NodeTimeline
          nodes={nodesData}
          currentNodeId={currentNodeId}
          visitedNodeIds={visitedNodeIds}
          onNodeClick={handleNodeClick}
        />

        <main style={{
          flex: 1,
          padding: '40px',
          overflowY: 'auto'
        }}>
          {currentNode ? (
            <NodeDetail node={currentNode} />
          ) : (
            <div style={{
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{
                textAlign: 'center',
                background: 'rgba(139, 26, 26, 0.5)',
                border: '3px solid #FFD700',
                borderRadius: '20px',
                padding: '60px',
                backdropFilter: 'blur(10px)'
              }}>
                <div style={{ fontSize: '100px', marginBottom: '30px', color: '#FFD700' }}>☭</div>
                <h2 style={{
                  fontSize: '48px',
                  color: '#FFD700',
                  fontWeight: 'bold',
                  marginBottom: '20px',
                  textShadow: '0 0 30px rgba(255, 215, 0, 0.5)'
                }}>启航1921</h2>
                <div style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '10px',
                  marginBottom: '20px'
                }}>
                  {[...Array(5)].map((_, i) => (
                    <span key={i} style={{ color: '#FFD700', fontSize: '28px' }}>★</span>
                  ))}
                </div>
                <p style={{
                  fontSize: '24px',
                  color: '#FFE4B5',
                  marginBottom: '30px'
                }}>红船精神全景导览</p>
                <div style={{
                  height: '2px',
                  width: '300px',
                  background: 'linear-gradient(90deg, transparent, #FFD700, transparent)',
                  margin: '30px auto'
                }}></div>
                <p style={{
                  color: '#fff',
                  fontSize: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px'
                }}>
                  <span style={{ color: '#FFD700' }}>←</span>
                  <span>请从左侧选择一个节点开始导览</span>
                </p>
              </div>
            </div>
          )}
        </main>

        <ChatPanel
          messages={messages}
          currentNode={currentNode}
          onSendMessage={handleSendMessage}
          onQuestionClick={handleQuestionClick}
          onGenerateSummary={handleGenerateSummary}
          canGenerateSummary={visitedNodeIds.length >= 2}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}

export default App;
