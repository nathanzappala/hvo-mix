import React from 'react';

interface HeaderProps {
  title: string;
  onSettingsPress: () => void;
}

export default function Header({ title, onSettingsPress }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-title-row">
        <img
          src="./new-icons/icon.png"
          alt="HVO Mix"
          className="header-icon"
        />
        <span className="header-title">{title}</span>
      </div>
      <button className="header-settings-btn" onClick={onSettingsPress} aria-label="Settings">
        ⚙
      </button>
    </header>
  );
}