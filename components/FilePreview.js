'use client';
import { useState } from 'react';

export default function FilePreview({ files }) {
  const [active, setActive] = useState(null);

  if (!files || files.length === 0) {
    return <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>No files uploaded.</p>;
  }

  return (
    <>
      <div className="preview-scroll">
        {files.map((f, i) => (
          <div key={i}>
            {f.fileType === 'image' ? (
              <img
                src={f.url} alt={f.originalName}
                className="preview-thumb"
                onClick={() => setActive(f)}
                title="Click to enlarge"
              />
            ) : (
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', cursor: 'pointer' }}
                onClick={() => setActive(f)}
              >
                <span style={{ fontSize: '24px' }}>📄</span>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 500 }}>{f.originalName || 'Document'}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Click to preview PDF</div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {active && (
        <div className="modal-overlay" onClick={() => setActive(null)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '800px' }}>
            <div className="modal-header">
              <div className="modal-title">{active.originalName || 'Preview'}</div>
              <button className="modal-close" onClick={() => setActive(null)}>✕</button>
            </div>
            {active.fileType === 'image' ? (
              <img src={active.url} alt={active.originalName} className="preview-img" style={{ width: '100%' }} />
            ) : (
              <iframe src={active.url} className="preview-pdf" title="PDF Preview" />
            )}
          </div>
        </div>
      )}
    </>
  );
}
