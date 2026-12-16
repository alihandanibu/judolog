
import { trainings } from './trainings';
import type { TrainingSession } from '@/types';

let lastTrainingId = 0;

const wait = (milliseconds: number) =>
  new Promise<void>((resolve) =>
    setTimeout(resolve, milliseconds)
  );

// READ ALL
export async function fetchTrainings(
  { fail = false }: { fail?: boolean } = {},
): Promise<TrainingSession[]> {
  await wait(800);

  if (fail) {
    throw new Error('Could not load trainings');
  }

  return [...trainings];
}

// READ ONE
export function getTraining(
  id: string
): TrainingSession | undefined {
  return trainings.find(
    (training) => training.id === id
  );
}

// READ RELATED
export function getRelatedTrainings(
  selected: TrainingSession
): TrainingSession[] {
  return trainings.filter(
    (training) =>
      training.id !== selected.id &&
      training.durationMinutes === selected.durationMinutes
  );
}

// CREATE
export async function saveTraining(
  session: Omit<TrainingSession, 'id'>
): Promise<TrainingSession> {
  await wait(600);

  const created: TrainingSession = {
    ...session,
    id: String(lastTrainingId = Math.max(Date.now(), lastTrainingId + 1)),
  };

  trainings.unshift(created);

  return created;
}

// UPDATE
export async function updateTraining(
  id: string,
  changes: Omit<TrainingSession, 'id'>
): Promise<TrainingSession> {
  await wait(600);

  const index = trainings.findIndex(
    (session) => session.id === id
  );

  if (index === -1) {
    throw new Error('Training not found');
  }

  const updated: TrainingSession = {
    ...trainings[index],
    ...changes,
    id,
  };

  trainings[index] = updated;

  return updated;
}

// DELETE
export async function deleteTraining(
  id: string
): Promise<void> {
  await wait(600);

  const index = trainings.findIndex(
    (session) => session.id === id
  );

  if (index === -1) {
    throw new Error('Training not found');
  }

  trainings.splice(index, 1);
}
