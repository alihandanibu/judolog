import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link, router } from 'expo-router';
import { useTrainingsStore } from '@/store/trainings-store';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, type Theme } from '@/hooks/use-theme';
import type { TrainingSession } from '@/types';
import { formatDate } from '@/utils/format';
import { useDurationFormat } from '@/context/settings-context';

type TrainingDetailsProps = {
  training: TrainingSession;
  from?: string;
};

export default function TrainingDetails({ training, from }: TrainingDetailsProps) {
  const theme = useTheme();
  const formatDuration = useDurationFormat();
  const styles = createStyles(theme);
  const insets = useSafeAreaInsets();
  const trainings = useTrainingsStore((s) => s.trainings);
  const relatedTrainings = trainings.filter((session) =>
    session.id !== training.id && session.durationMinutes === training.durationMinutes,
  );

  function goBack() {
    if (router.canGoBack()) {
      router.dismissTo('/');
    } else {
      router.replace('/');
    }
  }

  const values = [
    { label: 'Duration', value: formatDuration(training.durationMinutes) },
    { label: 'Date', value: formatDate(training.date) },
    { label: 'Session ID', value: training.id },
  ];

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: 24 + insets.bottom },
      ]}
    >
      {training.photoUrl ? (
        <Image
          source={{ uri: training.photoUrl }}
          style={styles.photo}
          resizeMode="cover"
          accessibilityLabel={`Photo for ${training.title}`}
        />
      ) : null}

      <Text style={styles.title}>{training.title}</Text>

      {from ? (
        <Text style={styles.body}>Opened from filter: {from}</Text>
      ) : null}

      <View style={styles.values}>
        {values.map(({ label, value }) => (
          <View key={label} style={styles.valueBox}>
            <Text style={styles.valueLabel}>{label}</Text>
            <Text style={styles.valueText}>{value}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Techniques practiced</Text>
      <Text style={styles.body}>
        {training.techniques.join(' · ')}
      </Text>

      <Text style={styles.sectionTitle}>Training notes</Text>
      <Text style={styles.body}>
        {training.notes?.trim() || 'No notes for this training.'}
      </Text>
      <View style={{ gap: 8 }}>
        <Text style={styles.sectionTitle}>Same-duration sessions</Text>

        {relatedTrainings.length > 0 ? (
          relatedTrainings.map((session) => (
            <Link
              key={session.id}
              push
              href={{
                pathname: '/training/[id]',
                params: { id: session.id },
              }}
              style={{
                color: theme.primary,
                fontSize: 16,
                paddingVertical: 12,
              }}
            >
              {session.title}
            </Link>
          ))
        ) : (
          <Text style={styles.body}>
            No other sessions with the same duration.
          </Text>
        )}
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={goBack}
        style={{
          backgroundColor: theme.primary,
          padding: 16,
          borderRadius: 12,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: theme.background, fontWeight: '700', fontSize: 16 }}>
          Back to the list
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const createStyles = (theme: Theme) => StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.background,
  },
  content: {
    padding: 24,
    gap: 16,
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
  },
  photo: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: theme.text,
  },
  values: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  valueBox: {
    flexGrow: 1,
    minWidth: 120,
    padding: 14,
    gap: 6,
    borderWidth: 1,
    borderColor: theme.muted,
    borderRadius: 12,
  },
  valueLabel: {
    fontSize: 12,
    color: theme.muted,
  },
  valueText: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.text,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.text,
  },
  body: {
    fontSize: 16,
    lineHeight: 25,
    color: theme.text,
  },
});
