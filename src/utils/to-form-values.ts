import type { TrainingFormValues, TrainingSession } from '@/types';

export function toFormValues(training: TrainingSession): TrainingFormValues {
  return {
    title: training.title,
    date: training.date,
    duration: String(training.durationMinutes),
    techniques: training.techniques.join(', '),
    focus: training.focus ?? '',
    addNotes: Boolean(training.notes),
    notes: training.notes ?? '',
  };
}
