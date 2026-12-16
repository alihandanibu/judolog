import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import type { TrainingSession } from '@/types';
import { formatDate } from '@/utils/format';
import { useDurationFormat } from '@/context/settings-context';

type TrainingCardProps = {
  training: TrainingSession;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  onLongPress?: () => void;
};

export default function TrainingCard({ training, style, onPress, onLongPress }: TrainingCardProps) {
  const formatDuration = useDurationFormat();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${training.title}, ${formatDate(training.date)}, ${formatDuration(training.durationMinutes)}. Techniques: ${training.techniques.join(", ")}.`}
      accessibilityHint={onLongPress ? 'Open training details. Long press to delete.' : 'Open training details'}
      onLongPress={onLongPress}
      android_ripple={{ color: '#CBD5E1' }}
      onPress={onPress}
      style={({ pressed }) => [styles.card, style, pressed && styles.pressed]}
    >
      <Image
        source={{
          uri: training.photoUrl ??
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/050907-M-7747B-002-Judo.jpg/1280px-050907-M-7747B-002-Judo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
        }}
        style={styles.photo}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <Text style={styles.title}>{training.title}</Text>
        <Text style={styles.details}>
          {formatDate(training.date)} · {formatDuration(training.durationMinutes)}
        </Text>
        <Text style={styles.techniques}>
          {training.techniques.join(' · ')}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#E6EEF7',
  },
  pressed: {
    opacity: 0.6,
  },
  photo: {
    width: '100%',
    height: 160,
  },
  content: {
    padding: 16,
    gap: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#14213D',
  },
  details: {
    color: '#475569',
  },
  techniques: {
    color: '#334155',
  },
});
