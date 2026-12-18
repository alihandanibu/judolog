import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type DurationUnit = 'minutes' | 'hours';
type SettingsState = {
  durationUnit: DurationUnit;
  hydrated: boolean;
  setDurationUnit: (unit: DurationUnit) => void;
};

export const useSettingsStore = create<SettingsState>()(
  persist((set, get) => ({
    durationUnit: 'minutes',
    hydrated: false,
    setDurationUnit: (unit) => { if (get().hydrated) set({ durationUnit: unit }); },
  }), {
    name: 'judolog-settings',
    storage: createJSONStorage(() => AsyncStorage),
    partialize: (state) => ({ durationUnit: state.durationUnit }),
    version: 1,
    onRehydrateStorage: () => (_state, error) => {
      if (!error) useSettingsStore.setState({ hydrated: true });
      else console.warn('Could not read saved duration preference', error);
    },
  })
);
