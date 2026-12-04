export type TrainingSession = {
  id: string;
  title: string;
  date: string;
  durationMinutes: number;
  techniques: string[];
  notes?: string;
  photoUrl?: string;
  focus?: TrainingFocus;
};

export type TrainingFocus = 'Standing' | 'Groundwork' | 'Randori';

export type TrainingFormValues = {
  title: string;
  date: string;
  duration: string;
  techniques: string;
  focus: TrainingFocus | '';
  addNotes: boolean;
  notes: string;
};
