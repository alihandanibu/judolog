import { create } from 'zustand';
import { fetchTrainings } from '@/data/api';
import type { TrainingSession } from '@/types';

export type LoadingStatus =
  | 'idle'
  | 'loading'
  | 'error'
  | 'ready';

type TrainingsState = {
  trainings: TrainingSession[];
  status: LoadingStatus;
  errorMessage: string;
  load: () => Promise<void>;
  refresh: () => Promise<void>;
};

export const useTrainingsStore = create<TrainingsState>()(
  (set, get) => ({
    trainings: [],
    status: 'idle',
    errorMessage: '',

    refresh: async () => {
      const trainings = await fetchTrainings({ fail: process.env.EXPO_PUBLIC_FAIL_TRAININGS === 'true' });
      set({ trainings });
    },

    load: async () => {
      const currentStatus = get().status;

      if (
        currentStatus === 'loading' ||
        currentStatus === 'ready'
      ) {
        return;
      }

      console.log('[TrainingsStore] Loading trainings');

      set({
        status: 'loading',
        errorMessage: '',
      });

      try {
        const trainings = await fetchTrainings({ fail: process.env.EXPO_PUBLIC_FAIL_TRAININGS === 'true' });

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
  }),
);
