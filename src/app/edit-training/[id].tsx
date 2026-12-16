import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';
import TrainingForm from '@/components/TrainingForm';
import JournalState from '@/components/JournalState';
import { useTraining, useTrainingsStore } from '@/store/trainings-store';
import { useTheme } from '@/hooks/use-theme';
import { toFormValues } from '@/utils/to-form-values';

export default function EditTrainingRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const status = useTrainingsStore((s) => s.status);
  const updateTraining = useTrainingsStore((s) => s.updateTraining);
  const training = useTraining(id);

  if (status !== 'ready') return <JournalState />;

  if (!training) return (
    <View style={{ padding: 24, backgroundColor: theme.background, flex: 1 }}>
      <Stack.Screen options={{ title: 'Not found' }} />
      <Text style={{ color: theme.text }}>Training not found.</Text>
    </View>
  );

  const trainingId = training.id;
  function close() {
    if (router.canGoBack()) router.back();
    else router.replace({ pathname: '/training/[id]', params: { id: trainingId } });
  }

  return (
    <>
      <Stack.Screen options={{ title: 'Edit training' }} />
      <TrainingForm
        key={trainingId}
        initialValues={toFormValues(training)}
        submitLabel="Save changes"
        onCancel={close}
        onSubmit={async (session) => {
          await updateTraining(trainingId, session);
          close();
        }}
      />
    </>
  );
}
