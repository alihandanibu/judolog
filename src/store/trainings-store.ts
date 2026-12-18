import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { trainings as sampleTrainings } from '@/data/trainings';
import type { TrainingSession } from '@/types';

type TrainingInput = Omit<TrainingSession, 'id'>;
type TrainingsState = {
  trainings: TrainingSession[];
  status: 'ready';
  addTraining: (session: TrainingInput) => Promise<void>;
  updateTraining: (id: string, changes: TrainingInput) => Promise<void>;
  deleteTraining: (id: string) => Promise<void>;
};

export const TRAININGS_STORAGE_KEY = 'judolog-trainings';
const startingTrainings = () => sampleTrainings.map((training) => ({
  ...training, techniques: [...training.techniques],
}));
let lastId = 0;

export const useTrainingsStore = create<TrainingsState>()(
  persist((set, get) => ({
    trainings: startingTrainings(),
    status: 'ready',
    addTraining: async (session) => {

      let id: string;
      do {
        lastId = Math.max(Date.now(), lastId + 1);
        id = String(lastId);
      } while (get().trainings.some((training) => training.id === id));
      set((state) => ({ trainings: [{ ...session, id }, ...state.trainings] }));
    },
    updateTraining: async (id, changes) => {

      if (!get().trainings.some((training) => training.id === id)) throw new Error('Training not found');
      set((state) => ({ trainings: state.trainings.map((training) =>
        training.id === id ? { ...training, ...changes, id } : training) }));
    },
    deleteTraining: async (id) => {

      if (!get().trainings.some((training) => training.id === id)) throw new Error('Training not found');
      set((state) => ({ trainings: state.trainings.filter((training) => training.id !== id) }));
    },
  }), {
    name: TRAININGS_STORAGE_KEY,
    storage: createJSONStorage(() => AsyncStorage),
    partialize: (state) => ({ trainings: state.trainings }),
    version: 1,

  })
);

export function useTraining(id: string | undefined) {
  return useTrainingsStore((state) => state.trainings.find((training) => training.id === id));
}
