import React from 'react';

interface NotchSelectorProps {
  label: string;
  filledNotches: number;
  totalNotches: number;
  onFilledChange: (filled: number) => void;
}

export default function NotchSelector({ label, filledNotches, totalNotches, onFilledChange }: NotchSelectorProps) {
  const notches = Array.from({ length: totalNotches }, (_, i) => i);

  return (
    <div className="notches-container">
      <div className="slider-label-row">
        <span className="slider-label">{label}</span>
        <span style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-secondary)' }}>
          {filledNotches}/{totalNotches}
        </span>
      </div>
      <div className="notches-row">
        {notches.map((index) => {
          const isFilled = index < filledNotches;
          return (
            <button
              key={index}
              className={`notch ${isFilled ? 'filled' : ''}`}
              onClick={() => onFilledChange(index + 1)}
            >
              <div className="notch-inner" />
            </button>
          );
        })}
      </div>
    </div>
  );
}