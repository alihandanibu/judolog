import { trainings } from './trainings';
import type { TrainingSession } from '@/types';

const wait = (milliseconds: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, milliseconds));

export async function fetchTrainings(
  { fail = false }: { fail?: boolean } = {},
): Promise<TrainingSession[]> {
  await wait(800);

  if (fail) {
    throw new Error('Could not load trainings');
  }

  return [...trainings];
}

export function getTraining(id: string): TrainingSession | undefined {
  return trainings.find((training) => training.id === id);
}

export function getRelatedTrainings(
  selected: TrainingSession,
): TrainingSession[] {
  return trainings.filter(
    (training) =>
      training.id !== selected.id &&
      training.durationMinutes === selected.durationMinutes,
  );
}

export async function saveTraining(session: Omit<TrainingSession, 'id'>): Promise<TrainingSession> {
  await wait(600);
  const created: TrainingSession = { ...session, id: String(Date.now()) };
  trainings.unshift(created);
  return created;
}

export async function updateTraining(id: string, changes: Omit<TrainingSession, 'id'>): Promise<TrainingSession> {
  await wait(600);
  const index = trainings.findIndex((session) => session.id === id);
  if (index === -1) throw new Error('Training not found');
  const updated: TrainingSession = { ...trainings[index], ...changes, id };
  trainings[index] = updated;
  return updated;
}
