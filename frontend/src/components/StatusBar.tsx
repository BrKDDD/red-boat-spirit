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
    <header style={{
      background: 'linear-gradient(90deg, #8B1A1A 0%, #C8232C 50%, #8B1A1A 100%)',
      padding: '20px 40px',
      borderBottom: '3px solid #FFD700',
      boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
      position: 'relative'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        background: 'linear-gradient(90deg, transparent, #FFD700, transparent)'
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '2px',
        background: 'linear-gradient(90deg, transparent, #FFD700, transparent)'
      }}></div>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        maxWidth: '1800px',
        margin: '0 auto'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{
            fontSize: '48px',
            color: '#FFD700',
            textShadow: '0 0 20px rgba(255, 215, 0, 0.5)'
          }}>★</div>
          <div>
            <h1 style={{
              fontSize: '36px',
              color: '#fff',
              fontWeight: 'bold',
              letterSpacing: '4px',
              textShadow: '2px 2px 8px rgba(0,0,0,0.5)',
              margin: 0
            }}>启航1921</h1>
            <p style={{
              fontSize: '14px',
              color: '#FFE4B5',
              letterSpacing: '2px',
              marginTop: '5px'
            }}>红船精神全景导览系统</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          {currentNodeTitle && (
            <div style={{
              background: 'rgba(0,0,0,0.3)',
              padding: '10px 20px',
              borderRadius: '8px',
              border: '1px solid rgba(255, 215, 0, 0.3)',
              color: '#fff'
            }}>
              <div style={{ fontSize: '12px', color: '#FFE4B5' }}>当前节点</div>
              <div style={{ fontWeight: 'bold', color: '#FFD700', marginTop: '5px' }}>{currentNodeTitle}</div>
            </div>
          )}
          <div style={{
            background: 'rgba(0,0,0,0.3)',
            padding: '10px 20px',
            borderRadius: '8px',
            border: '1px solid rgba(255, 215, 0, 0.3)',
            color: '#fff',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <div className={`w-2.5 h-2.5 rounded-full ${statusColors[modelStatus]}`}></div>
            <span>{statusTexts[modelStatus]}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
