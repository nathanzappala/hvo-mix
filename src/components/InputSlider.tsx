import React from 'react';

interface InputSliderProps {
  label: string;
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  showPercentage?: boolean;
}

export default function InputSlider({
  label,
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  unit = '%',
  showPercentage = true,
}: InputSliderProps) {
  const displayValue = showPercentage
    ? `${Math.round(value * 100)}${unit}`
    : `${Math.round(value * 100)}${unit}`;

  return (
    <div className="slider-container">
      <div className="slider-label-row">
        <span className="slider-label">{label}</span>
        <span className="slider-value">{displayValue}</span>
      </div>
      <input
        type="range"
        className="slider-input"
        min={min}
        max={max}
        value={value * max}
        onChange={(e) => onValueChange(parseFloat(e.target.value) / max)}
        step={step}
      />
    </div>
  );
}