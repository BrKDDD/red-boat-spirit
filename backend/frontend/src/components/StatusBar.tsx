interface StatusBarProps {
  modelStatus: 'connected' | 'disconnected' | 'error';
  currentNodeTitle: string | null;
}

export default function StatusBar({ modelStatus, currentNodeTitle }: StatusBarProps) {
  const statusColors = {
    connected: 'bg-green-500',
    disconnected: 'bg-gray-400',
    error: 'bg-red-500'
  };

  const statusTexts = {
    connected: '模型服务已连接',
    disconnected: '模型服务未连接',
    error: '模型服务异常'
  };

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold text-red-primary">启航1921</h1>
        <span className="text-sm text-gray-500">红船精神全景导览</span>
      </div>

      <div className="flex items-center gap-6 text-sm">
        {currentNodeTitle && (
          <div className="text-gray-600">
            当前节点: <span className="font-medium text-red-accent">{currentNodeTitle}</span>
          </div>
        )}

        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${statusColors[modelStatus]}`} />
          <span className="text-gray-600">{statusTexts[modelStatus]}</span>
        </div>

        <div className="text-gray-500">本地知识库已加载</div>
      </div>
    </div>
  );
}
