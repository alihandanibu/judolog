import { createContext, useContext, useState, type ReactNode } from 'react';

type DurationUnit = 'minutes' | 'hours';
type Settings = {
  durationUnit: DurationUnit;
  setDurationUnit: (unit: DurationUnit) => void;
};

const SettingsContext = createContext<Settings | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [durationUnit, setDurationUnit] = useState<DurationUnit>('minutes');
  return (
    <SettingsContext.Provider value={{ durationUnit, setDurationUnit }}>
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
