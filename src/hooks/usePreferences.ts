import { useState, useEffect, useCallback } from 'react';

export interface RefuelHistoryEntry {
  id: string;
  timestamp: string;
  currentHvo: number;
  desiredHvo: number;
  tankCapacity: number;
  fillPercentage: number;
  hvoAdded: number;
  dieselAdded: number;
  optionLabel: string;
  finalHvoPercentage: number;
}

export interface Preferences {
  hvoCurrent: number;
  hvoDesired: number;
  tankCapacity: number;
  notchCount: number;
  fillMode: 'percentage' | 'notches';
  language: 'it' | 'en';
  firstLaunch: boolean;
  colorScheme: 'light' | 'dark';
  disclaimerAccepted: boolean;
  refuelHistory: RefuelHistoryEntry[];
}

const DEFAULT_PREFERENCES: Preferences = {
  hvoCurrent: 0,
  hvoDesired: 0.8,
  tankCapacity: 60,
  notchCount: 8,
  fillMode: 'percentage',
  language: 'it',
  firstLaunch: true,
  colorScheme: 'light',
  disclaimerAccepted: false,
  refuelHistory: [],
};

const STORAGE_KEY = 'hvo_mix_preferences';

function loadFromLocalStorage(): Preferences {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_PREFERENCES, ...parsed };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

function saveToLocalStorage(prefs: Preferences): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch (error) {
    console.warn('Failed to save preferences:', error);
  }
}

export function getAllLocalStorageData(): Record<string, string> {
  const allData: Record<string, string> = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) {
        allData[key] = localStorage.getItem(key) || '';
      }
    }
  } catch (e) {
    console.warn('Failed to read localStorage:', e);
  }
  return allData;
}

export function importLocalStorageData(data: Record<string, string>): void {
  try {
    for (const [key, value] of Object.entries(data)) {
      localStorage.setItem(key, value);
    }
  } catch (e) {
    console.warn('Failed to import localStorage:', e);
  }
}

export function usePreferences() {
  const [preferences, setPreferences] = useState<Preferences>(DEFAULT_PREFERENCES);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loaded = loadFromLocalStorage();
    setPreferences(loaded);
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      // Update CSS theme attribute
      document.documentElement.setAttribute('data-theme', preferences.colorScheme);
    }
  }, [preferences.colorScheme, isLoaded]);

  const persistPreferences = useCallback((newPrefs: Preferences) => {
    setPreferences(newPrefs);
    saveToLocalStorage(newPrefs);
  }, []);

  const updatePreference = useCallback(<K extends keyof Preferences>(
    key: K,
    value: Preferences[K]
  ) => {
    setPreferences((prev) => {
      const next = { ...prev, [key]: value };
      saveToLocalStorage(next);
      return next;
    });
  }, []);

  const updateMultiplePreferences = useCallback((updates: Partial<Preferences>) => {
    setPreferences((prev) => {
      const next = { ...prev, ...updates };
      saveToLocalStorage(next);
      return next;
    });
  }, []);

  const addRefuelHistoryEntry = useCallback((entry: RefuelHistoryEntry) => {
    setPreferences((prev) => {
      const nextHistory = [entry, ...prev.refuelHistory].slice(0, 8);
      const next = { ...prev, refuelHistory: nextHistory };
      saveToLocalStorage(next);
      return next;
    });
  }, []);

  const confirmRefuel = useCallback((entry: RefuelHistoryEntry) => {
    updatePreference('hvoCurrent', entry.desiredHvo);
    addRefuelHistoryEntry(entry);
  }, [addRefuelHistoryEntry, updatePreference]);

  return {
    preferences,
    isLoaded,
    updatePreference,
    updateMultiplePreferences,
    confirmRefuel,
  };
}