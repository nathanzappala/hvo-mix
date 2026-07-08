import React, { useRef, useState } from 'react';
import { RefuelHistoryEntry, getAllLocalStorageData, importLocalStorageData } from '../hooks/usePreferences';

interface RefuelHistoryProps {
  history: RefuelHistoryEntry[];
  t: (path: string) => string;
  language: 'it' | 'en';
  onImportComplete: () => void;
}

export default function RefuelHistory({ history, t, language, onImportComplete }: RefuelHistoryProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<string | null>(null);

  const handleExport = () => {
    try {
      const data = getAllLocalStorageData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `hvo-mix-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setMessage(t('history.backupExported'));
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      console.warn('Export failed:', err);
    }
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target?.result as string);
          importLocalStorageData(data);
          setMessage(t('history.backupImported'));
          setTimeout(() => setMessage(null), 3000);
          onImportComplete();
        } catch (parseErr) {
          console.warn('Import parse failed:', parseErr);
        }
      };
      reader.readAsText(file);
    } catch (err) {
      console.warn('Import failed:', err);
    }
    // Reset input so same file can be re-imported
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  if (!history.length) {
    return (
      <div className="card">
        <div className="history-title-row">
          <span style={{ fontSize: 20, color: 'var(--accent)' }}>🕐</span>
          <span className="history-title">{t('history.title')}</span>
        </div>
        <div className="history-empty">{t('history.empty')}</div>

        <div className="backup-section">
          <div className="backup-section-title">{t('history.backupSection')}</div>
          <div className="backup-buttons">
            <button className="btn btn-secondary btn-sm" onClick={handleExport}>
              ⬇ {t('history.exportBackup')}
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => fileInputRef.current?.click()}>
              ⬆ {t('history.importBackup')}
            </button>
          </div>
          {message && <div style={{ fontSize: 12, marginTop: 8, color: 'var(--accent)' }}>{message}</div>}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          className="file-input-hidden"
          onChange={handleImport}
        />
      </div>
    );
  }

  return (
    <div className="card">
      <div className="history-title-row">
        <span style={{ fontSize: 20, color: 'var(--accent)' }}>🕐</span>
        <span className="history-title">{t('history.title')}</span>
      </div>

      {history.slice(0, 5).map((entry) => {
        const date = new Date(entry.timestamp);
        const dateStr = date.toLocaleDateString(language === 'it' ? 'it-IT' : 'en-US');
        return (
          <div key={entry.id} className="history-item">
            <div className="history-item-header">
              <span className="history-item-date">{dateStr}</span>
              <span className="history-badge">{entry.optionLabel}</span>
            </div>
            <div className="history-item-meta">
              {t('history.target')}: {Math.round(entry.desiredHvo * 100)}% · {t('history.current')}: {Math.round(entry.currentHvo * 100)}%
            </div>
            <div className="history-metrics-row">
              <div className="history-metric">
                <div className="history-metric-label">{t('history.hvoAdded')}</div>
                <div className="history-metric-value" style={{ color: 'var(--accent)' }}>
                  {entry.hvoAdded.toFixed(1)} L
                </div>
              </div>
              <div className="history-metric">
                <div className="history-metric-label">{t('history.dieselAdded')}</div>
                <div className="history-metric-value" style={{ color: 'var(--diesel)' }}>
                  {entry.dieselAdded.toFixed(1)} L
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <div className="backup-section">
        <div className="backup-section-title">{t('history.backupSection')}</div>
        <div className="backup-buttons">
          <button className="btn btn-secondary btn-sm" onClick={handleExport}>
            ⬇ {t('history.exportBackup')}
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => fileInputRef.current?.click()}>
            ⬆ {t('history.importBackup')}
          </button>
        </div>
        {message && <div style={{ fontSize: 12, marginTop: 8, color: 'var(--accent)' }}>{message}</div>}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        className="file-input-hidden"
        onChange={handleImport}
      />
    </div>
  );
}