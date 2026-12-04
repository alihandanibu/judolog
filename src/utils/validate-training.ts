import type { TrainingFormValues } from '@/types';

type Errors = Partial<Record<keyof TrainingFormValues, string>>;

function localToday() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return year + '-' + month + '-' + day;
}

export function validateTraining(values: TrainingFormValues, todayDate = localToday()): Errors {
  const errors: Errors = {};
  if (values.title.trim().length < 3) errors.title = 'Enter a title with at least 3 characters.';

  const date = values.date.trim();
  const parsed = new Date(date + 'T00:00:00Z');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
    errors.date = 'Enter a valid date (YYYY-MM-DD).';
  } else if (date > todayDate) {
    errors.date = 'Date cannot be in the future.';
  }

  const duration = Number(values.duration.replace(',', '.').trim());
  if (!values.duration.trim() || !Number.isFinite(duration) || duration <= 0 || duration > 300) {
    errors.duration = 'Enter a duration between 0 and 300 minutes.';
  }
  if (!values.techniques.split(',').some((name) => name.trim().length > 0)) {
    errors.techniques = 'Enter at least one technique.';
  }
  if (values.focus === '') errors.focus = 'Choose a training focus.';
  return errors;
}
