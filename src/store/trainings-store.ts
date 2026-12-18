
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  fetchTrainings,
  saveTraining,
  updateTraining as updateTrainingApi,
  deleteTraining as deleteTrainingApi,
} from '@/data/api';
import type { TrainingSession } from '@/types';

export type LoadingStatus =
  | 'idle'
  | 'loading'
  | 'error'
  | 'ready';

type TrainingInput = Omit<TrainingSession, 'id'>;

type TrainingsState = {
  trainings: TrainingSession[];
  status: LoadingStatus;
  errorMessage: string;

  load: () => Promise<void>;
  refresh: () => Promise<void>;

  addTraining: (session: TrainingInput) => Promise<void>;

  updateTraining: (
    id: string,
    changes: TrainingInput
  ) => Promise<void>;

  deleteTraining: (id: string) => Promise<void>;
};

function fetchSessions() {
  return fetchTrainings({
    fail: process.env.EXPO_PUBLIC_FAIL_TRAININGS === 'true',
  });
}

export const useTrainingsStore = create<TrainingsState>()(
  persist((set, get) => ({
    trainings: [],
    status: 'idle',
    errorMessage: '',

    load: async () => {
      const status = get().status;

      if (status === 'loading' || status === 'ready') {
        return;
      }

      console.log('[TrainingsStore] Loading trainings');

      set({
        status: 'loading',
        errorMessage: '',
      });

      try {
        const trainings = await fetchSessions();

        set({
          trainings,
          status: 'ready',
        });
      } catch (error) {
        set({
          status: 'error',
          errorMessage:
            error instanceof Error
              ? error.message
              : 'Could not load trainings',
        });
      }
    },

    refresh: async () => {
      const trainings = await fetchSessions();

      set({ trainings });
    },

    addTraining: async (session) => {
      const created = await saveTraining(session);

      set((state) => ({
        trainings: [created, ...state.trainings],
      }));
    },

    updateTraining: async (id, changes) => {
      const updated = await updateTrainingApi(id, changes);

      set((state) => ({
        trainings: state.trainings.map((training) =>
          training.id === id ? updated : training
        ),
      }));
    },

    deleteTraining: async (id) => {
      await deleteTrainingApi(id);

      set((state) => ({
        trainings: state.trainings.filter(
          (training) => training.id !== id
        ),
      }));
    },
  }), {
    name: 'judolog-trainings',
    storage: createJSONStorage(() => AsyncStorage),
    partialize: (state) => ({ trainings: state.trainings }),
    version: 1,
  })
);

export function useTraining(id: string | undefined) {
  return useTrainingsStore((state) =>
    state.trainings.find((training) => training.id === id),
  );
}
