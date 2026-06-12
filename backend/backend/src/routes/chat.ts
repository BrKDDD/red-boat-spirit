import { Router } from 'express';
import { getNodeById, getAllNodes, getNodesByIds } from '../services/knowledge';
import { callModel, checkModelHealth } from '../services/model';
import { buildSystemPrompt, buildSummaryPrompt } from '../prompts/system';
import type { ChatRequest, SummaryRequest } from '../types';

const router = Router();

// 获取所有节点
router.get('/nodes', (req, res) => {
  res.json(getAllNodes());
});

// 节点导览讲解
router.post('/introduce', async (req, res) => {
  try {
    const { nodeId } = req.body;

    if (!nodeId) {
      return res.status(400).json({ error: '缺少节点ID' });
    }

    const node = getNodeById(nodeId);
    if (!node) {
      return res.status(404).json({ error: '节点未找到' });
    }

    const systemPrompt = buildSystemPrompt(node, true);
    const messages = [
      { role: 'system' as const, content: systemPrompt },
      { role: 'user' as const, content: `请为我介绍${node.title}节点` }
    ];

    await callModel(messages, true, res);
  } catch (error) {
    console.error('Introduce error:', error);
    res.status(500).json({ error: '服务器错误' });
  }
});

// 问答对话
router.post('/chat', async (req, res) => {
  try {
    const { message, nodeId, conversationHistory = [] }: ChatRequest = req.body;

    if (!message || !nodeId) {
      return res.status(400).json({ error: '缺少必要参数' });
    }

    const node = getNodeById(nodeId);
    if (!node) {
      return res.status(404).json({ error: '节点未找到' });
    }

    const systemPrompt = buildSystemPrompt(node, false);
    const messages = [
      { role: 'system' as const, content: systemPrompt },
      ...conversationHistory,
      { role: 'user' as const, content: message }
    ];

    await callModel(messages, true, res);
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: '服务器错误' });
  }
});

// 生成学习小结
router.post('/summary', async (req, res) => {
  try {
    const { visitedNodes, conversationHistory }: SummaryRequest = req.body;

    if (!visitedNodes || visitedNodes.length < 2) {
      return res.status(400).json({ error: '至少需要访问2个节点才能生成学习小结' });
    }

    const nodes = getNodesByIds(visitedNodes);
    if (nodes.length === 0) {
      return res.status(404).json({ error: '未找到相关节点' });
    }

    // 提取对话摘要（最多最近10条）
    const recentHistory = conversationHistory.slice(-10);
    const conversationSummary = recentHistory
      .map(msg => `${msg.role === 'user' ? '学生' : '讲解员'}: ${msg.content}`)
      .join('\n');

    const systemPrompt = buildSummaryPrompt(nodes, conversationSummary);
    const messages = [
      { role: 'user' as const, content: systemPrompt }
    ];

    await callModel(messages, true, res);
  } catch (error) {
    console.error('Summary error:', error);
    res.status(500).json({ error: '服务器错误' });
  }
});

// 模型健康检查
router.get('/model/health', async (req, res) => {
  try {
    const isHealthy = await checkModelHealth();
    res.json({
      status: isHealthy ? 'connected' : 'disconnected',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.json({
      status: 'error',
      timestamp: new Date().toISOString()
    });
  }
});

export default router;
