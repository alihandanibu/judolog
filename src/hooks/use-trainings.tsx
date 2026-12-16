import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';
import { fetchTrainings } from '@/data/api';
import {
  useTrainingsStore,
  type LoadingStatus,
} from '@/store/trainings-store';
import type { TrainingSession } from '@/types';

type Journal = {
  trainings: TrainingSession[];
  status: LoadingStatus;
  errorMessage: string;
  refreshing: boolean;
  refreshError: string;
  retry: () => void;
  refresh: () => Promise<void>;
  reload: () => Promise<void>;
  deleteTraining: (id: string) => void;
};

const TrainingsContext = createContext<Journal | null>(null);

export function TrainingsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const trainings = useTrainingsStore((s) => s.trainings);
  const status = useTrainingsStore((s) => s.status);
  const errorMessage = useTrainingsStore((s) => s.errorMessage);
  const load = useTrainingsStore((s) => s.load);

  const [refreshing, setRefreshing] = useState(false);
  const [refreshError, setRefreshError] = useState('');

  function retry() {
    void load();
  }

  async function refresh() {
    if (refreshing) return;

    setRefreshing(true);
    setRefreshError('');

    try {
      const sessions = await fetchTrainings();

      useTrainingsStore.setState({
        trainings: sessions,
        status: 'ready',
      });
    } catch {
      setRefreshError(
        'Could not refresh trainings. Pull down to try again.',
      );
    } finally {
      setRefreshing(false);
    }
  }

  const reload = useCallback(async () => {
    if (useTrainingsStore.getState().status !== 'ready') return;

    try {
      const sessions = await fetchTrainings();

      useTrainingsStore.setState({
        trainings: sessions,
        status: 'ready',
      });
    } catch (error) {
      useTrainingsStore.setState({
        status: 'error',
        errorMessage:
          error instanceof Error
            ? error.message
            : 'Could not load trainings',
      });
    }
  }, []);

  function deleteTraining(id: string) {
    useTrainingsStore.setState((state) => ({
      trainings: state.trainings.filter(
        (session) => session.id !== id,
      ),
    }));
  }

  return (
    <TrainingsContext.Provider
      value={{
        trainings,
        status,
        errorMessage,
        refreshing,
        refreshError,
        retry,
        refresh,
        reload,
        deleteTraining,
      }}
    >
      {children}
    </TrainingsContext.Provider>
  );
}

export function useTrainings() {
  const journal = useContext(TrainingsContext);

  if (!journal) {
    throw new Error(
      'useTrainings must be used inside TrainingsProvider',
    );
  }

  return journal;
}
