import React, { useState } from 'react';

interface DisclaimerModalProps {
  visible: boolean;
  onAccept: () => void;
  onClose: () => void;
  requireAcceptance: boolean;
  t: (path: string) => string;
}

export default function DisclaimerModal({
  visible,
  onAccept,
  onClose,
  requireAcceptance,
  t,
}: DisclaimerModalProps) {
  const [accepted, setAccepted] = useState(false);

  const handleAccept = () => {
    if (requireAcceptance && !accepted) return;
    onAccept();
    setAccepted(false);
  };

  const handleClose = () => {
    setAccepted(false);
    onClose();
  };

  if (!visible) return null;

  return (
    <div className="modal-overlay" style={{ alignItems: 'stretch' }}>
      <div className="modal fullscreen">
        <div className="modal-header">
          <div className="modal-title">
            <span style={{ marginRight: 8 }}>🛡️</span>
            {t('disclaimer.title')}
          </div>
          {!requireAcceptance && (
            <button className="btn-icon" onClick={handleClose}>✕</button>
          )}
        </div>

        <div className="disclaimer-body" style={{ flex: 1, overflowY: 'auto' }}>
          {t('disclaimer.content')}
        </div>

        <div className="modal-footer">
          {requireAcceptance && (
            <div className="checkbox-row" onClick={() => setAccepted(!accepted)}>
              <div className={`checkbox ${accepted ? 'checked' : ''}`}>
                {accepted && <span style={{ color: '#fff', fontSize: 14, fontWeight: 700 }}>✓</span>}
              </div>
              <span className="checkbox-label">
                {t('disclaimer.checkbox')}
              </span>
            </div>
          )}

          {requireAcceptance ? (
            <button
              className={`btn btn-block ${accepted ? 'btn-primary' : ''}`}
              onClick={handleAccept}
              disabled={!accepted}
              style={!accepted ? { backgroundColor: 'var(--border)', color: 'var(--text-tertiary)', cursor: 'default' } : {}}
            >
              {t('disclaimer.acceptButton')}
            </button>
          ) : (
            <button className="btn btn-primary btn-block" onClick={handleClose}>
              {t('app.close')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}