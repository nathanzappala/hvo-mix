import React, { useState, useMemo, useCallback, useEffect } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  StyleSheet,
  Platform,
  StatusBar,
  KeyboardAvoidingView,
} from 'react-native';
import { SPACING, COLORS_LIGHT, COLORS_DARK } from './src/constants/theme';
import { usePreferences, RefuelHistoryEntry } from './src/hooks/usePreferences';
import { useLanguage } from './src/hooks/useLanguage';
import { Language } from './src/utils/i18n';
import { calculateHVO, notchesToPercentage } from './src/utils/calculations';
import Header from './src/components/Header';
import InputSlider from './src/components/InputSlider';
import TankCapacityInput from './src/components/TankCapacityInput';
import FillModeSelector from './src/components/FillModeSelector';
import NotchSelector from './src/components/NotchSelector';
import ResultCard from './src/components/ResultCard';
import SettingsModal from './src/components/SettingsModal';
import RefuelHistory from './src/components/RefuelHistory';
import DisclaimerModal from './src/components/DisclaimerModal';

export default function App() {
  const { preferences, isLoaded, updatePreference, updateMultiplePreferences, confirmRefuel } = usePreferences();
  const { t } = useLanguage(preferences.language, (lang: Language) => updatePreference('language', lang as any));
  const language = preferences.language;
  const setLanguage = (lang: Language) => updatePreference('language', lang as any);

  const [colorScheme, setColorScheme] = useState<'light' | 'dark'>(preferences.colorScheme);
  const currentColors = colorScheme === 'dark' ? COLORS_DARK : COLORS_LIGHT;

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
  // Ref per tracciare il primo caricamento
  const isFirstLoadRef = React.useRef(true);

  useEffect(() => {
    if (isLoaded && isFirstLoadRef.current) {
      // Usa i valori da preferences solo al primo caricamento
      setHvoCurrent(preferences.hvoCurrent);
      setHvoDesired(preferences.hvoDesired);
      setTankCapacity(preferences.tankCapacity);
      setFillMode(preferences.fillMode);
      setNotchCount(preferences.notchCount);
      setColorScheme(preferences.colorScheme);

      // FLUSSO PRIMO AVVIO:
      // 1. Se disclaimer non ancora accettato → schermata bloccante
      // 2. Poi se firstLaunch → Settings per configurazione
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
    // Dopo aver accettato il disclaimer, mostra settings se primo avvio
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
    setColorScheme(scheme);
    updatePreference('colorScheme', scheme);
  }, [updatePreference]);

  if (!isLoaded) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: currentColors.background }]}>
        <View style={[styles.loadingContainer, { backgroundColor: currentColors.background }]} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: currentColors.background }]}>
      <StatusBar barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'} backgroundColor={currentColors.card} />
      <Header title={t('app.title')} onSettingsPress={() => setShowSettings(true)} colors={currentColors} />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <InputSlider label={t('labels.hvoCurrent')} value={hvoCurrent} onValueChange={(value) => { setHvoCurrent(value); updatePreference('hvoCurrent', value); }} colors={currentColors} />
          <InputSlider label={t('labels.hvoDesired')} value={hvoDesired} onValueChange={handleHvoDesiredChange} colors={currentColors} />
          <TankCapacityInput label={t('labels.tankCapacity')} unit={t('labels.tankCapacityUnit')} value={tankCapacity} onValueChange={handleTankCapacityChange} colors={currentColors} />
          <FillModeSelector label={t('labels.fillMode')} mode={fillMode} onModeChange={handleFillModeChange} percentageLabel={t('labels.percentage')} notchesLabel={t('labels.notches')} colors={currentColors} />

          {fillMode === 'percentage' ? (
            <InputSlider label={t('labels.fillLevel')} value={fillPercentage} onValueChange={setFillPercentage} colors={currentColors} />
          ) : (
            <NotchSelector label={t('labels.notchesFilled')} filledNotches={filledNotches} totalNotches={notchCount} onFilledChange={setFilledNotches} colors={currentColors} />
          )}

          <ResultCard result={result} onConfirm={handleConfirmRefuel} confirmLabel={t('app.confirm')} confirmedLabel={t('app.confirmed')} isConfirmed={isConfirmed} errorMessage={errorMessage} t={t} colors={currentColors} />
          <RefuelHistory history={preferences.refuelHistory ?? []} colors={currentColors} t={t} />
        </ScrollView>
      </KeyboardAvoidingView>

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
        colorScheme={colorScheme}
        onColorSchemeChange={handleColorSchemeChange}
        colors={currentColors}
        t={t}
        isFirstLaunch={isFirstLaunch}
        onOpenDisclaimer={handleOpenDisclaimer}
      />

      <DisclaimerModal
        visible={showDisclaimer}
        onAccept={handleDisclaimerAccept}
        onClose={handleDisclaimerClose}
        requireAcceptance={requireDisclaimerAcceptance}
        colors={{ ...currentColors, danger: '#EF4444' }}
        t={t}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  flex: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.xl,
    paddingBottom: SPACING.xxxl + 20,
  },
});