import React from 'react';

interface TankCapacityInputProps {
  label: string;
  unit: string;
  value: number;
  onValueChange: (value: number) => void;
}

export default function TankCapacityInput({ label, unit, value, onValueChange }: TankCapacityInputProps) {
  const handleChange = (text: string) => {
    const num = parseFloat(text.replace(',', '.'));
    if (!isNaN(num) && num > 0) {
      onValueChange(num);
    } else if (text === '') {
      onValueChange(0);
    }
  };

  return (
    <div className="input-group">
      <div className="input-label">{label}</div>
      <div className="input-row">
        <input
          type="number"
          className="input-field"
          value={value > 0 ? String(value) : ''}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="60"
          min={0}
          step="any"
        />
        <span className="input-unit">{unit}</span>
      </div>
    </div>
  );
}