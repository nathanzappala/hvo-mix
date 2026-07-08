import React, { useState } from 'react';
import { Language } from '../utils/i18n';

interface SettingsModalProps {
  visible: boolean;
  onClose: () => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  fillMode: 'percentage' | 'notches';
  onFillModeChange: (mode: 'percentage' | 'notches') => void;
  notchCount: number;
  onNotchCountChange: (count: number) => void;
  tankCapacity: number;
  onTankCapacityChange: (capacity: number) => void;
  hvoDesired: number;
  onHvoDesiredChange: (value: number) => void;
  colorScheme: 'light' | 'dark';
  onColorSchemeChange: (scheme: 'light' | 'dark') => void;
  t: (path: string) => string;
  isFirstLaunch?: boolean;
  onOpenDisclaimer?: () => void;
}

export default function SettingsModal({
  visible,
  onClose,
  language,
  onLanguageChange,
  fillMode,
  onFillModeChange,
  notchCount,
  onNotchCountChange,
  tankCapacity,
  onTankCapacityChange,
  colorScheme,
  onColorSchemeChange,
  t,
  isFirstLaunch = false,
  onOpenDisclaimer,
}: SettingsModalProps) {
  const [localNotchCount, setLocalNotchCount] = useState(String(notchCount));
  const [localTankCapacity, setLocalTankCapacity] = useState(tankCapacity > 0 ? String(tankCapacity) : '');

  const handleSave = () => {
    const notchNum = parseInt(localNotchCount, 10);
    if (!isNaN(notchNum) && notchNum >= 2 && notchNum <= 30) {
      onNotchCountChange(notchNum);
    }
    const tankNum = parseFloat(localTankCapacity.replace(',', '.'));
    if (!isNaN(tankNum) && tankNum > 0) {
      onTankCapacityChange(tankNum);
    }
    onClose();
  };

  if (!visible) return null;

  return (
    <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget && !isFirstLaunch) onClose(); }}>
      <div className="modal">
        <div className="modal-header">
          <div className="modal-title">
            {isFirstLaunch ? t('settings.firstLaunchTitle') : t('settings.title')}
          </div>
          {!isFirstLaunch && (
            <button className="btn-icon" onClick={onClose}>✕</button>
          )}
        </div>

        {isFirstLaunch && <div className="first-launch-desc">{t('settings.firstLaunchDescription')}</div>}

        <div className="modal-scroll">
          {/* Language */}
          <div className="section">
            <div className="section-title">{t('settings.languageSection')}</div>
            <div className="segmented-control">
              <button
                className={`segment ${language === 'it' ? 'active' : ''}`}
                onClick={() => onLanguageChange('it')}
              >
                Italiano
              </button>
              <button
                className={`segment ${language === 'en' ? 'active' : ''}`}
                onClick={() => onLanguageChange('en')}
              >
                English
              </button>
            </div>
          </div>

          {/* Fill mode */}
          <div className="section">
            <div className="section-title">{t('settings.fillModeSection')}</div>
            <div className="segmented-control">
              <button
                className={`segment ${fillMode === 'percentage' ? 'active' : ''}`}
                onClick={() => onFillModeChange('percentage')}
              >
                {t('labels.percentage')}
              </button>
              <button
                className={`segment ${fillMode === 'notches' ? 'active' : ''}`}
                onClick={() => onFillModeChange('notches')}
              >
                {t('labels.notches')}
              </button>
            </div>
          </div>

          {/* Tank section */}
          <div className="section">
            <div className="section-title">{t('settings.tankSection')}</div>
            <div className="input-group">
              <div className="input-label">{t('labels.tankCapacity')}</div>
              <div className="input-row">
                <input
                  type="number"
                  className="input-field"
                  value={localTankCapacity}
                  onChange={(e) => setLocalTankCapacity(e.target.value)}
                  placeholder="60"
                  min={0}
                  step="any"
                />
                <span className="input-unit">{t('labels.tankCapacityUnit')}</span>
              </div>
            </div>
            <div className="input-group">
              <div className="input-label">{t('labels.notchCount')}</div>
              <div className="input-description">{t('settings.notchCountDescription')}</div>
              <input
                type="number"
                className="input-field"
                value={localNotchCount}
                onChange={(e) => setLocalNotchCount(e.target.value)}
                placeholder="8"
                min={2}
                max={30}
                step={1}
              />
            </div>
          </div>

          {/* Theme */}
          <div className="section">
            <div className="section-title">{t('settings.themeSection')}</div>
            <div className="segmented-control">
              <button
                className={`segment ${colorScheme === 'light' ? 'active' : ''}`}
                onClick={() => onColorSchemeChange('light')}
              >
                {t('settings.lightTheme')}
              </button>
              <button
                className={`segment ${colorScheme === 'dark' ? 'active' : ''}`}
                onClick={() => onColorSchemeChange('dark')}
              >
                {t('settings.darkTheme')}
              </button>
            </div>
          </div>

          {/* Guide */}
          <div className="section">
            <div className="section-title">{t('guide.title')}</div>
            <div className="guide-content">{t('guide.content')}</div>
          </div>

          {/* Info */}
          <div className="section">
            <div className="section-title">{t('settings.infoSection')}</div>
            <button className="info-link" onClick={() => onOpenDisclaimer?.()}>
              <span style={{ fontSize: 20 }}>🛡️</span>
              <span className="info-link-text">{t('disclaimer.footerLink')}</span>
              <span className="chevron">›</span>
            </button>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-primary btn-block" onClick={handleSave}>
            {t('app.save')}
          </button>
        </div>
      </div>
    </div>
  );
}