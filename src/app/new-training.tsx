import { router, Stack } from 'expo-router';
import TrainingForm from '@/components/TrainingForm';
import { saveTraining } from '@/data/api';
import { useTrainingsStore } from '@/store/trainings-store';
import type { TrainingFormValues } from '@/types';

const emptyValues: TrainingFormValues = {
  title: '',
  date: '',
  duration: '',
  techniques: '',
  focus: '',
  addNotes: false,
  notes: '',
};

export default function NewTrainingRoute() {
  const close = () => router.canGoBack() ? router.back() : router.replace('/');
  return (
    <>
      <Stack.Screen options={{ title: 'New training' }} />
      <TrainingForm
        initialValues={emptyValues}
        submitLabel="Save training"
        onCancel={close}
        onSubmit={async (session) => { await saveTraining(session); await useTrainingsStore.getState().refresh(); close(); }}
      />
    </>
  );
}
