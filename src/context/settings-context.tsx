import { createContext, useContext, type ReactNode } from 'react';
import { useSettingsStore, type DurationUnit } from '@/store/settings-store';
type Settings = {
  durationUnit: DurationUnit;
  setDurationUnit: (unit: DurationUnit) => void;
  settingsHydrated: boolean;
};

const SettingsContext = createContext<Settings | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const durationUnit = useSettingsStore((s) => s.durationUnit);
  const setDurationUnit = useSettingsStore((s) => s.setDurationUnit);
  const settingsHydrated = useSettingsStore((s) => s.hydrated);
  return (
    <SettingsContext.Provider value={{ durationUnit, setDurationUnit, settingsHydrated }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const settings = useContext(SettingsContext);
  if (!settings) throw new Error('SettingsProvider is missing');
  return settings;
}

export function useDurationFormat() {
  const { durationUnit } = useSettings();
  return (minutes: number) => durationUnit === 'hours'
    ? Number((minutes / 60).toFixed(2)) + ' h'
    : minutes + ' min';
}
