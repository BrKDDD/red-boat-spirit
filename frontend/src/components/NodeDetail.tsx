import { useState } from 'react';
import ImageGallery from 'react-image-gallery';
import 'react-image-gallery/styles/image-gallery.css';
import type { NodeKnowledge } from '../types';

interface NodeDetailProps {
  node: NodeKnowledge;
}

export default function NodeDetail({ node }: NodeDetailProps) {
  const [showSources, setShowSources] = useState(false);

  const images = [
    {
      original: node.image,
      thumbnail: node.image,
      description: node.title
    }
  ];

  return (
    <div style={{
      background: '#fff',
      borderRadius: '12px',
      overflow: 'hidden',
      border: '3px solid #FFD700',
      boxShadow: '0 8px 32px rgba(0,0,0,0.5)'
    }}>
      <div style={{ position: 'relative' }}>
        <ImageGallery
          items={images}
          showThumbnails={false}
          showPlayButton={false}
          showFullscreenButton={true}
          showNav={false}
          autoPlay={false}
        />
        <div style={{
          position: 'absolute',
          top: '10px',
          left: '10px',
          background: 'linear-gradient(90deg, #8B1A1A, #C8232C)',
          color: '#fff',
          padding: '8px 16px',
          borderRadius: '20px',
          fontSize: '13px',
          fontWeight: 'bold',
          border: '2px solid #FFD700',
          zIndex: 10
        }}>
          📅 {node.period}
        </div>
      </div>

      <div style={{ padding: '40px' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '15px',
          marginBottom: '30px',
          paddingBottom: '20px',
          borderBottom: '2px solid rgba(255, 215, 0, 0.3)'
        }}>
          <div style={{
            width: '4px',
            height: '60px',
            background: 'linear-gradient(180deg, #C8232C, #FFD700)',
            borderRadius: '2px'
          }}></div>
          <div style={{ flex: 1 }}>
            <h2 style={{
              fontSize: '32px',
              fontWeight: 'bold',
              color: '#8B1A1A',
              marginBottom: '10px',
              letterSpacing: '2px'
            }}>{node.title}</h2>
            <div style={{ display: 'flex', gap: '5px' }}>
              {[...Array(5)].map((_, i) => (
                <span key={i} style={{ color: '#FFD700', fontSize: '16px' }}>★</span>
              ))}
            </div>
          </div>
        </div>

        <p style={{
          fontSize: '18px',
          lineHeight: '2',
          color: '#333',
          background: 'rgba(255, 215, 0, 0.05)',
          padding: '25px',
          borderRadius: '8px',
          borderLeft: '4px solid #C8232C',
          marginBottom: '30px'
        }}>{node.summary}</p>

        <div style={{
          background: 'linear-gradient(135deg, rgba(139, 26, 26, 0.05), rgba(255, 215, 0, 0.05))',
          padding: '25px',
          borderRadius: '8px',
          border: '2px solid rgba(255, 215, 0, 0.3)'
        }}>
          <button
            onClick={() => setShowSources(!showSources)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: 'none',
              border: 'none',
              color: '#8B1A1A',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer',
              width: '100%',
              padding: 0
            }}
          >
            <span style={{
              fontSize: '18px',
              color: '#FFD700',
              transition: 'transform 0.3s',
              transform: showSources ? 'rotate(90deg)' : 'rotate(0deg)'
            }}>▶</span>
            <span style={{ flex: 1, textAlign: 'left' }}>资料依据</span>
            <span style={{ fontSize: '12px', color: '#999' }}>REFERENCES</span>
          </button>

          {showSources && (
            <div style={{
              marginTop: '20px',
              paddingLeft: '30px',
              display: 'flex',
              flexDirection: 'column',
              gap: '15px'
            }}>
              {node.sources.map((source, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    background: '#fff',
                    padding: '15px',
                    borderRadius: '8px',
                    borderLeft: '4px solid #FFD700',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                  }}
                >
                  <span style={{ fontSize: '18px', color: '#FFD700' }}>📚</span>
                  <span style={{ color: '#333', lineHeight: '1.8' }}>{source}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
