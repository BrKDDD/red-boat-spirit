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

    // 清空当前消息，准备新节点导览
    setMessages([]);
    setIsLoading(true);

    try {
      let fullContent = '';
      await introduceNode(nodeId, (chunk) => {
        fullContent += chunk;
        setMessages([{
          id: Date.now().toString(),
          role: 'assistant',
          content: fullContent,
          nodeId,
          timestamp: Date.now()
        }]);
      });
    } catch (error) {
      console.error('Introduction error:', error);
      setMessages([{
        id: Date.now().toString(),
        role: 'assistant',
        content: '抱歉，智能体服务暂时不可用，请检查本地模型服务是否启动。',
        timestamp: Date.now()
      }]);
      setModelStatus('error');
    } finally {
      setIsLoading(false);
    }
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
    <div className="h-screen flex flex-col bg-bg-light">
      <StatusBar
        modelStatus={modelStatus}
        currentNodeTitle={currentNode?.title || null}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* 左侧：节点时间线 */}
        <div className="w-80 flex-shrink-0">
          <NodeTimeline
            nodes={nodesData}
            currentNodeId={currentNodeId}
            visitedNodeIds={visitedNodeIds}
            onNodeClick={handleNodeClick}
          />
        </div>

        {/* 中间：节点详情 */}
        <div className="flex-1 p-6 overflow-y-auto">
          {currentNode ? (
            <NodeDetail node={currentNode} />
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-red-primary mb-4">启航1921</h2>
                <p className="text-gray-600 mb-6">红船精神全景导览</p>
                <p className="text-gray-500">← 请从左侧选择一个节点开始导览</p>
              </div>
            </div>
          )}
        </div>

        {/* 右侧：聊天面板 */}
        <div className="w-96 flex-shrink-0 p-6 pl-0">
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
    </div>
  );
}

export default App;
