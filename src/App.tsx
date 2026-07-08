import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { usePreferences, RefuelHistoryEntry } from './hooks/usePreferences';
import { useLanguage } from './hooks/useLanguage';
import { Language } from './utils/i18n';
import { calculateHVO, notchesToPercentage } from './utils/calculations';
import Header from './components/Header';
import InputSlider from './components/InputSlider';
import TankCapacityInput from './components/TankCapacityInput';
import FillModeSelector from './components/FillModeSelector';
import NotchSelector from './components/NotchSelector';
import ResultCard from './components/ResultCard';
import SettingsModal from './components/SettingsModal';
import RefuelHistory from './components/RefuelHistory';
import DisclaimerModal from './components/DisclaimerModal';

export default function App() {
  const { preferences, isLoaded, updatePreference, updateMultiplePreferences, confirmRefuel } = usePreferences();
  const { t } = useLanguage(preferences.language, (lang: Language) => updatePreference('language', lang as any));
  const language = preferences.language;
  const setLanguage = (lang: Language) => updatePreference('language', lang as any);

  const [hvoCurrent, setHvoCurrent] = useState(0);
  const [hvoDesired, setHvoDesired] = useState(0.8);
  const [tankCapacity, setTankCapacity] = useState(60);
  const [fillPercentage, setFillPercentage] = useState(0.75);
  const [filledNotches, setFilledNotches] = useState(0);
  const [fillMode, setFillMode] = useState<'percentage' | 'notches'>('percentage');
  const [notchCount, setNotchCount] = useState(8);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [isFirstLaunch, setIsFirstLaunch] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [requireDisclaimerAcceptance, setRequireDisclaimerAcceptance] = useState(false);
  const [historyKey, setHistoryKey] = useState(0);

  const isFirstLoadRef = useRef(true);

  useEffect(() => {
    if (isLoaded && isFirstLoadRef.current) {
      setHvoCurrent(preferences.hvoCurrent);
      setHvoDesired(preferences.hvoDesired);
      setTankCapacity(preferences.tankCapacity);
      setFillMode(preferences.fillMode);
      setNotchCount(preferences.notchCount);

      if (!preferences.disclaimerAccepted) {
        setRequireDisclaimerAcceptance(true);
        setShowDisclaimer(true);
      } else if (preferences.firstLaunch) {
        setIsFirstLaunch(true);
        setShowSettings(true);
      }

      isFirstLoadRef.current = false;
    }
  }, [isLoaded, preferences]);

  const effectiveFillPercentage = useMemo(() => {
    if (fillMode === 'notches' && notchCount > 0) {
      return notchesToPercentage(filledNotches, notchCount);
    }
    return fillPercentage;
  }, [fillMode, filledNotches, notchCount, fillPercentage]);

  const result = useMemo(() => {
    if (tankCapacity <= 0 || effectiveFillPercentage <= 0) return null;

    return calculateHVO({
      tankCapacity,
      fillPercentage: effectiveFillPercentage,
      hvoCurrent,
      hvoDesired,
    });
  }, [tankCapacity, effectiveFillPercentage, hvoCurrent, hvoDesired]);

  const errorMessage = useMemo(() => {
    if (tankCapacity <= 0) return t('errors.capacityRequired');
    if (effectiveFillPercentage <= 0) return t('errors.fillLevelRequired');
    return undefined;
  }, [tankCapacity, effectiveFillPercentage, t]);

  const handleConfirmRefuel = useCallback(async () => {
    if (!result) return;

    const bestOption = result.separatePumps;
    const entry: RefuelHistoryEntry = {
      id: `${Date.now()}`,
      timestamp: new Date().toISOString(),
      currentHvo: hvoCurrent,
      desiredHvo: hvoDesired,
      tankCapacity,
      fillPercentage: effectiveFillPercentage,
      hvoAdded: bestOption.hvoToAdd,
      dieselAdded: bestOption.dieselToAdd,
      optionLabel: bestOption.label,
      finalHvoPercentage: bestOption.final.hvoPercentage,
    };

    await confirmRefuel(entry);
    setIsConfirmed(true);
    setTimeout(() => setIsConfirmed(false), 4000);
  }, [confirmRefuel, result, hvoCurrent, hvoDesired, tankCapacity, effectiveFillPercentage]);

  const handleSettingsClose = useCallback(() => {
    setShowSettings(false);
    if (isFirstLaunch) {
      setIsFirstLaunch(false);
      updateMultiplePreferences({ firstLaunch: false });
    }
  }, [isFirstLaunch, updateMultiplePreferences]);

  const handleDisclaimerAccept = useCallback(async () => {
    await updateMultiplePreferences({ disclaimerAccepted: true });
    setShowDisclaimer(false);
    setRequireDisclaimerAcceptance(false);
    if (preferences.firstLaunch) {
      setIsFirstLaunch(true);
      setShowSettings(true);
    }
  }, [updateMultiplePreferences, preferences.firstLaunch]);

  const handleDisclaimerClose = useCallback(() => {
    setShowDisclaimer(false);
    setRequireDisclaimerAcceptance(false);
  }, []);

  const handleOpenDisclaimer = useCallback(() => {
    setRequireDisclaimerAcceptance(false);
    setShowDisclaimer(true);
  }, []);

  const handleFillModeChange = useCallback((mode: 'percentage' | 'notches') => {
    setFillMode(mode);
    updatePreference('fillMode', mode);
  }, [updatePreference]);

  const handleNotchCountChange = useCallback((count: number) => {
    setNotchCount(count);
    updatePreference('notchCount', count);
  }, [updatePreference]);

  const handleTankCapacityChange = useCallback((capacity: number) => {
    setTankCapacity(capacity);
    updatePreference('tankCapacity', capacity);
  }, [updatePreference]);

  const handleHvoDesiredChange = useCallback((value: number) => {
    setHvoDesired(value);
    updatePreference('hvoDesired', value);
  }, [updatePreference]);

  const handleLanguageChange = useCallback((lang: Language) => {
    setLanguage(lang);
  }, [setLanguage]);

  const handleColorSchemeChange = useCallback((scheme: 'light' | 'dark') => {
    updatePreference('colorScheme', scheme);
  }, [updatePreference]);

  const handleImportComplete = useCallback(() => {
    setHistoryKey(k => k + 1);
    window.location.reload();
  }, []);

  if (!isLoaded) {
    return <div className="loading-container" />;
  }

  return (
    <div className="safe-area">
      <Header title={t('app.title')} onSettingsPress={() => setShowSettings(true)} />

      <div className="scroll-view">
        <div className="scroll-content">
          <InputSlider
            label={t('labels.hvoCurrent')}
            value={hvoCurrent}
            onValueChange={(value: number) => { setHvoCurrent(value); updatePreference('hvoCurrent', value); }}
          />
          <InputSlider
            label={t('labels.hvoDesired')}
            value={hvoDesired}
            onValueChange={handleHvoDesiredChange}
          />
          <TankCapacityInput
            label={t('labels.tankCapacity')}
            unit={t('labels.tankCapacityUnit')}
            value={tankCapacity}
            onValueChange={handleTankCapacityChange}
          />
          <FillModeSelector
            label={t('labels.fillMode')}
            mode={fillMode}
            onModeChange={handleFillModeChange}
            percentageLabel={t('labels.percentage')}
            notchesLabel={t('labels.notches')}
          />

          {fillMode === 'percentage' ? (
            <InputSlider
              label={t('labels.fillLevel')}
              value={fillPercentage}
              onValueChange={setFillPercentage}
            />
          ) : (
            <NotchSelector
              label={t('labels.notchesFilled')}
              filledNotches={filledNotches}
              totalNotches={notchCount}
              onFilledChange={setFilledNotches}
            />
          )}

          <ResultCard
            result={result}
            onConfirm={handleConfirmRefuel}
            confirmLabel={t('app.confirm')}
            confirmedLabel={t('app.confirmed')}
            isConfirmed={isConfirmed}
            errorMessage={errorMessage}
            t={t}
          />

          <RefuelHistory
            key={historyKey}
            history={preferences.refuelHistory ?? []}
            t={t}
            language={language}
            onImportComplete={handleImportComplete}
          />
        </div>
      </div>

      <SettingsModal
        visible={showSettings}
        onClose={handleSettingsClose}
        language={language}
        onLanguageChange={handleLanguageChange}
        fillMode={fillMode}
        onFillModeChange={handleFillModeChange}
        notchCount={notchCount}
        onNotchCountChange={handleNotchCountChange}
        tankCapacity={tankCapacity}
        onTankCapacityChange={handleTankCapacityChange}
        hvoDesired={hvoDesired}
        onHvoDesiredChange={handleHvoDesiredChange}
        colorScheme={preferences.colorScheme}
        onColorSchemeChange={handleColorSchemeChange}
        t={t}
        isFirstLaunch={isFirstLaunch}
        onOpenDisclaimer={handleOpenDisclaimer}
      />

      <DisclaimerModal
        visible={showDisclaimer}
        onAccept={handleDisclaimerAccept}
        onClose={handleDisclaimerClose}
        requireAcceptance={requireDisclaimerAcceptance}
        t={t}
      />
    </div>
  );
}