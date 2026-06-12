import { useState } from 'react';
import type { NodeKnowledge } from '../types';

interface NodeDetailProps {
  node: NodeKnowledge;
}

export default function NodeDetail({ node }: NodeDetailProps) {
  const [showSources, setShowSources] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* 主视觉图 */}
      <div className="relative w-full aspect-video bg-gray-200">
        <img
          src={node.image}
          alt={node.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450"%3E%3Crect fill="%23f5f5f0" width="800" height="450"/%3E%3Ctext x="400" y="225" text-anchor="middle" fill="%238B1A1A" font-size="24" font-family="sans-serif"%3E' + encodeURIComponent(node.title) + '%3C/text%3E%3C/svg%3E';
          }}
        />
        <div className="absolute top-4 left-4 bg-red-primary text-white px-4 py-1 rounded-full text-sm">
          {node.period}
        </div>
      </div>

      {/* 节点信息 */}
      <div className="p-6">
        <h2 className="text-2xl font-bold text-red-primary mb-3">{node.title}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">{node.summary}</p>

        {/* 资料依据折叠区 */}
        <div className="border-t border-gray-200 pt-4">
          <button
            onClick={() => setShowSources(!showSources)}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-red-accent transition-colors"
          >
            <span>{showSources ? '▼' : '▶'}</span>
            <span className="font-medium">资料依据</span>
          </button>

          {showSources && (
            <div className="mt-3 pl-6 text-sm text-gray-600">
              {node.sources.map((source, index) => (
                <div key={index} className="mb-1">• {source}</div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
