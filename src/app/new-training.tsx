
import { router, Stack } from 'expo-router';
import TrainingForm from '@/components/TrainingForm';
import JournalState from '@/components/JournalState';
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
  const status = useTrainingsStore((s) => s.status);
  const addTraining = useTrainingsStore(
    (state) => state.addTraining
  );

  const close = () =>
    router.canGoBack()
      ? router.back()
      : router.replace('/');

  if (status !== 'ready') return <JournalState />;

  return (
    <>
      <Stack.Screen options={{ title: 'New training' }} />

      <TrainingForm
        initialValues={emptyValues}
        submitLabel="Save training"
        onCancel={close}
        onSubmit={async (session) => {
          await addTraining(session);
          close();
        }}
      />
    </>
  );
}
