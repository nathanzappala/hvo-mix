import React from 'react';
import { CalculationResult, FuelOption } from '../utils/calculations';

interface ResultCardProps {
  result: CalculationResult | null;
  onConfirm: () => void;
  confirmLabel: string;
  confirmedLabel: string;
  isConfirmed: boolean;
  errorMessage?: string;
  t: (path: string) => string;
}

function FuelOptionCard({
  option,
  label,
  t,
}: {
  option: FuelOption;
  label: string;
  t: (path: string) => string;
}) {
  return (
    <div className="option-card">
      <div className="option-label">{label}</div>

      <div className="main-result">
        {option.achievable && option.litersToAdd > 0 ? (
          <>
            <div className="add-label">{t('result.add')}</div>
            <div className="add-value">
              {option.litersToAdd.toFixed(1)} <span className="add-unit">L</span>
            </div>

            <div className="breakdown-row">
              <div className="breakdown-item">
                <span className="breakdown-label">HVO</span>
                <span className="breakdown-value" style={{ color: 'var(--accent)' }}>
                  {option.hvoToAdd.toFixed(1)} L
                </span>
              </div>
              <div className="breakdown-item">
                <span className="breakdown-label">Diesel</span>
                <span className="breakdown-value" style={{ color: 'var(--diesel)' }}>
                  {option.dieselToAdd.toFixed(1)} L
                </span>
              </div>
            </div>
          </>
        ) : option.litersToAdd === 0 ? (
          <div className="empty-text">{t('result.noRefuelNeeded')}</div>
        ) : (
          <div className="empty-text">{t('result.fillFields')}</div>
        )}
      </div>

      <div className="detail-table">
        <div className="detail-row">
          <span className="detail-header"></span>
          <span className="detail-header">HVO</span>
          <span className="detail-header">Diesel</span>
          <span className="detail-header">Totale</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">{t('result.final')}</span>
          <span className="detail-value">{option.final.hvo.toFixed(1)} L</span>
          <span className="detail-value">{option.final.diesel.toFixed(1)} L</span>
          <span className="detail-value">{option.final.total.toFixed(1)} L</span>
        </div>
        <div className="percentage-row">
          <div className="percentage-badge hvo">
            HVO: {option.final.hvoPercentage.toFixed(1)}%
          </div>
          <div className="percentage-badge diesel">
            Diesel: {(100 - option.final.hvoPercentage).toFixed(1)}%
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ResultCard({
  result,
  onConfirm,
  confirmLabel,
  confirmedLabel,
  isConfirmed,
  errorMessage,
  t,
}: ResultCardProps) {
  if (errorMessage) {
    return (
      <div className="card error-card">
        <div className="error-text">{errorMessage}</div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: 'var(--xxl) var(--xl)' }}>
        <div className="empty-text">
          {isConfirmed ? `✅ ${confirmedLabel}` : t('result.fillFields')}
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="result-current-state">
        <div className="result-current-state-title">{t('result.currentInTank')}</div>
        <div className="result-current-state-row">
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)' }}>
            HVO:
          </span>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent)' }}>
            {result.currentInTank.hvo.toFixed(1)} L
          </span>
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)' }}>
            Diesel:
          </span>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--diesel)' }}>
            {result.currentInTank.diesel.toFixed(1)} L
          </span>
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)' }}>
            Spazio:
          </span>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>
            {result.availableSpace.toFixed(1)} L
          </span>
        </div>
      </div>

      <FuelOptionCard
        option={result.separatePumps}
        label={t('result.separatePumps')}
        t={t}
      />

      {!isConfirmed ? (
        <button className="btn btn-primary btn-block" onClick={onConfirm}>
          {confirmLabel}
        </button>
      ) : (
        <div className="confirmed-badge">
          <span className="confirmed-text">✅ {confirmedLabel}</span>
        </div>
      )}
    </div>
  );
}