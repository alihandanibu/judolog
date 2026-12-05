import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { fetchTrainings } from '@/data/api';
import type { TrainingSession } from '@/types';

type Journal = {
  trainings: TrainingSession[];
  status: 'loading' | 'error' | 'ready';
  errorMessage: string;
  refreshing: boolean;
  refreshError: string;
  retry: () => void;
  refresh: () => Promise<void>;
  reload: () => Promise<void>;
  deleteTraining: (id: string) => void;
};

const TrainingsContext = createContext<Journal | null>(null);

export function TrainingsProvider({ children }: { children: ReactNode }) {
  const [trainings, setTrainings] = useState<TrainingSession[]>([]);
  const [status, setStatus] = useState<Journal['status']>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [refreshError, setRefreshError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const sessions = await fetchTrainings();
        if (!ignore) {
          setTrainings(sessions);
          setStatus('ready');
        }
      } catch (error) {
        if (!ignore) {
          setErrorMessage(error instanceof Error ? error.message : 'Could not load trainings');
          setStatus('error');
        }
      }
    }

    void load();
    return () => { ignore = true; };
  }, [attempt]);

  function retry() {
    setStatus('loading');
    setErrorMessage('');
    setAttempt((previous) => previous + 1);
  }

  async function refresh() {
    if (refreshing) return;
    setRefreshing(true);
    setRefreshError('');
    try {
      setTrainings(await fetchTrainings());
    } catch {
      setRefreshError('Could not refresh trainings. Pull down to try again.');
    } finally {
      setRefreshing(false);
    }
  }

  const reload = useCallback(async () => {
    try {
      const sessions = await fetchTrainings();
      setTrainings(sessions);
      setStatus('ready');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Could not load trainings');
      setStatus('error');
    }
  }, []);

  function deleteTraining(id: string) {
    setTrainings((sessions) => sessions.filter((session) => session.id !== id));
  }

  // One journal keeps the list, Stats and tab badge consistent across tabs.
  return (
    <TrainingsContext.Provider value={{
      trainings, status, errorMessage, refreshing, refreshError, retry, refresh, reload, deleteTraining,
    }}>
      {children}
    </TrainingsContext.Provider>
  );
}

export function useTrainings() {
  const journal = useContext(TrainingsContext);
  if (!journal) throw new Error('useTrainings must be used inside TrainingsProvider');
  return journal;
}
