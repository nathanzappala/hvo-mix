import React from 'react';

interface FillModeSelectorProps {
  label: string;
  mode: 'percentage' | 'notches';
  onModeChange: (mode: 'percentage' | 'notches') => void;
  percentageLabel: string;
  notchesLabel: string;
}

export default function FillModeSelector({
  label,
  mode,
  onModeChange,
  percentageLabel,
  notchesLabel,
}: FillModeSelectorProps) {
  return (
    <div className="slider-container">
      <div className="slider-label">{label}</div>
      <div className="segmented-control" style={{ marginTop: 'var(--sm)' }}>
        <button
          className={`segment ${mode === 'percentage' ? 'active' : ''}`}
          onClick={() => onModeChange('percentage')}
        >
          {percentageLabel}
        </button>
        <button
          className={`segment ${mode === 'notches' ? 'active' : ''}`}
          onClick={() => onModeChange('notches')}
        >
          {notchesLabel}
        </button>
      </div>
    </div>
  );
}