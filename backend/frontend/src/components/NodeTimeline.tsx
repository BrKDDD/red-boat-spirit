import type { NodeKnowledge } from '../types';

interface NodeTimelineProps {
  nodes: NodeKnowledge[];
  currentNodeId: string | null;
  visitedNodeIds: string[];
  onNodeClick: (nodeId: string) => void;
}

export default function NodeTimeline({ nodes, currentNodeId, visitedNodeIds, onNodeClick }: NodeTimelineProps) {
  return (
    <div className="bg-white border-r border-gray-200 p-6 overflow-y-auto">
      <h2 className="text-lg font-bold text-red-primary mb-6">启航1921 路线</h2>

      <div className="space-y-4">
        {nodes.map((node, index) => {
          const isActive = node.id === currentNodeId;
          const isVisited = visitedNodeIds.includes(node.id);

          return (
            <div key={node.id} className="relative">
              {index < nodes.length - 1 && (
                <div className="absolute left-4 top-10 w-0.5 h-12 bg-gray-300" />
              )}

              <button
                onClick={() => onNodeClick(node.id)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  isActive
                    ? 'border-red-accent bg-red-50'
                    : isVisited
                    ? 'border-gold bg-yellow-50 hover:bg-yellow-100'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                      isActive
                        ? 'bg-red-accent text-white'
                        : isVisited
                        ? 'bg-gold text-white'
                        : 'bg-gray-300 text-gray-600'
                    }`}
                  >
                    {index + 1}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-900 mb-1">{node.title}</div>
                    <div className="text-xs text-gray-500">{node.period}</div>
                  </div>
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
