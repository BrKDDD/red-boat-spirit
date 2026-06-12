import type { NodeKnowledge } from '../types';

interface NodeTimelineProps {
  nodes: NodeKnowledge[];
  currentNodeId: string | null;
  visitedNodeIds: string[];
  onNodeClick: (nodeId: string) => void;
}

export default function NodeTimeline({ nodes, currentNodeId, visitedNodeIds, onNodeClick }: NodeTimelineProps) {
  return (
    <aside style={{
      width: '300px',
      background: 'linear-gradient(180deg, #6B0000 0%, #4a0000 100%)',
      borderRight: '3px solid #FFD700',
      overflowY: 'auto',
      padding: '30px 20px'
    }}>
      <h2 style={{
        color: '#FFD700',
        fontSize: '22px',
        fontWeight: 'bold',
        marginBottom: '30px',
        paddingBottom: '15px',
        borderBottom: '2px solid rgba(255, 215, 0, 0.3)',
        textAlign: 'center',
        letterSpacing: '3px'
      }}>☭ 导览路线</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {nodes.map((node, index) => {
          const isActive = node.id === currentNodeId;
          const isVisited = visitedNodeIds.includes(node.id);

          return (
            <div
              key={node.id}
              onClick={() => onNodeClick(node.id)}
              style={{
                background: isActive
                  ? 'linear-gradient(135deg, rgba(255, 215, 0, 0.2), rgba(200, 35, 44, 0.3))'
                  : 'rgba(255, 255, 255, 0.05)',
                border: `2px solid ${isActive ? '#FFD700' : 'rgba(255, 215, 0, 0.2)'}`,
                borderRadius: '8px',
                padding: '20px',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 215, 0, 0.1)';
                e.currentTarget.style.borderColor = '#FFD700';
                e.currentTarget.style.transform = 'translateX(5px)';
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                  e.currentTarget.style.borderColor = 'rgba(255, 215, 0, 0.2)';
                }
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              <div style={{
                display: 'inline-block',
                width: '32px',
                height: '32px',
                background: isActive ? '#FFD700' : 'rgba(255, 215, 0, 0.3)',
                color: isActive ? '#8B1A1A' : '#fff',
                borderRadius: '50%',
                textAlign: 'center',
                lineHeight: '32px',
                fontWeight: 'bold',
                marginBottom: '10px'
              }}>
                {isVisited ? '✓' : index + 1}
              </div>
              <div style={{
                color: '#fff',
                fontSize: '16px',
                fontWeight: 'bold',
                marginBottom: '8px'
              }}>{node.title}</div>
              <div style={{
                color: '#FFE4B5',
                fontSize: '12px'
              }}>📅 {node.period}</div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
