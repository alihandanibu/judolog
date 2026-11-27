import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, type Theme } from '@/hooks/use-theme';
import type { TrainingSession } from '@/types';
import { formatDate } from '@/utils/format';

type TrainingDetailsProps = {
  training: TrainingSession;
};

export default function TrainingDetails({ training }: TrainingDetailsProps) {
  const theme = useTheme();
  const styles = createStyles(theme);
  const insets = useSafeAreaInsets();

  const values = [
    { label: 'Duration', value: `${training.durationMinutes} min` },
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
