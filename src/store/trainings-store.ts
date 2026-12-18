import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { trainings as sampleTrainings } from '@/data/trainings';
import type { TrainingSession } from '@/types';

type TrainingInput = Omit<TrainingSession, 'id'>;
type TrainingsState = {
  trainings: TrainingSession[];
  hydrated: boolean;
  addTraining: (session: TrainingInput) => Promise<void>;
  updateTraining: (id: string, changes: TrainingInput) => Promise<void>;
  deleteTraining: (id: string) => Promise<void>;
};

export const TRAININGS_STORAGE_KEY = 'judolog-trainings';
const startingTrainings = () => sampleTrainings.map((training) => ({
  ...training, techniques: [...training.techniques],
}));
let lastId = 0;
// Keep storage read errors outside the persisted store: never overwrite data on failed hydration.
export const useHydrationIssue = create<{ message: string }>()(() => ({ message: '' }));

export const useTrainingsStore = create<TrainingsState>()(
  persist((set, get) => ({
    trainings: startingTrainings(),
    hydrated: false,
    addTraining: async (session) => {
      if (!get().hydrated) throw new Error('Trainings are not ready');
      let id: string;
      do {
        lastId = Math.max(Date.now(), lastId + 1);
        id = String(lastId);
      } while (get().trainings.some((training) => training.id === id));
      set((state) => ({ trainings: [{ ...session, id }, ...state.trainings] }));
    },
    updateTraining: async (id, changes) => {
      if (!get().hydrated) throw new Error('Trainings are not ready');
      if (!get().trainings.some((training) => training.id === id)) throw new Error('Training not found');
      set((state) => ({ trainings: state.trainings.map((training) =>
        training.id === id ? { ...training, ...changes, id } : training) }));
    },
    deleteTraining: async (id) => {
      if (!get().hydrated) throw new Error('Trainings are not ready');
      if (!get().trainings.some((training) => training.id === id)) throw new Error('Training not found');
      set((state) => ({ trainings: state.trainings.filter((training) => training.id !== id) }));
    },
  }), {
    name: TRAININGS_STORAGE_KEY,
    storage: createJSONStorage(() => AsyncStorage),
    partialize: (state) => ({ trainings: state.trainings }),
    version: 1,
    onRehydrateStorage: () => (_state, error) => {
      if (error) {
        useHydrationIssue.setState({ message: 'Could not read saved trainings. Restart the app or reset from About.' });
        return;
      }
      useTrainingsStore.setState({ hydrated: true });
      useHydrationIssue.setState({ message: '' });
    },
  })
);

export function useTraining(id: string | undefined) {
  return useTrainingsStore((state) => state.trainings.find((training) => training.id === id));
}

// Reset is explicit and destructive; the UI asks for confirmation.
export async function resetTrainings() {
  if (!useTrainingsStore.getState().hydrated && !useHydrationIssue.getState().message) throw new Error('Wait for saved data to load');
  await AsyncStorage.removeItem(TRAININGS_STORAGE_KEY);
  useTrainingsStore.setState({ trainings: startingTrainings(), hydrated: true });
  useHydrationIssue.setState({ message: '' });
}
