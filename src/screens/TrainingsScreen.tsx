import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EmptyState from '@/components/EmptyState';
import FilterChip from '@/components/FilterChip';
import TrainingCard from '@/components/TrainingCard';
import JournalState from '@/components/JournalState';
import { useTrainings } from '@/hooks/use-trainings';
import { useTrainingsStore } from '@/store/trainings-store';
import type { TrainingSession } from '@/types';
import { useTheme, type Theme } from '@/hooks/use-theme';

const SCREEN_PADDING = 16;
const CARD_GAP = 12;

type DurationFilter = 'all' | 'under60' | '60to89' | '90plus';
type SortOrder = 'original' | 'newest' | 'longest';

const durationFilters: { value: DurationFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'under60', label: 'Under 60 min' },
  { value: '60to89', label: '60–89 min' },
  { value: '90plus', label: '90+ min' },
];

const sortOptions: { value: SortOrder; label: string }[] = [
  { value: 'original', label: 'Original' },
  { value: 'newest', label: 'Newest' },
  { value: 'longest', label: 'Longest' },
];

function matchesDuration(duration: number, filter: DurationFilter) {
  switch (filter) {
    case 'all':
      return true;
    case 'under60':
      return duration < 60;
    case '60to89':
      return duration >= 60 && duration < 90;
    case '90plus':
      return duration >= 90;
  }
}

export default function TrainingsScreen() {
  const router = useRouter();
  const theme = useTheme();
  const styles = createStyles(theme);
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const cardWidth = (width - 2 * SCREEN_PADDING - (columns - 1) * CARD_GAP) / columns;

  const trainings = useTrainingsStore((s) => s.trainings);
  const status = useTrainingsStore((s) => s.status);
  const refresh = useTrainingsStore((s) => s.refresh);
  const { deleteTraining } = useTrainings();

  const [refreshing, setRefreshing] = useState(false);
  const [refreshError, setRefreshError] = useState('');
  const refreshingRef = useRef(false);
  const [filter, setFilter] = useState<DurationFilter>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('original');

  async function handleRefresh() {
    if (refreshingRef.current) return;

    refreshingRef.current = true;
    setRefreshing(true);
    setRefreshError('');

    try {
      await refresh();
    } catch {
      setRefreshError(
        'Could not refresh trainings. Pull down to try again.',
      );
    } finally {
      refreshingRef.current = false;
      setRefreshing(false);
    }
  }

  function confirmDelete(training: TrainingSession) {
    Alert.alert('Delete training?', `"${training.title}" will be removed.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteTraining(training.id),
      },
    ]);
  }

  const totalMinutes = trainings.reduce(
    (total, training) => total + training.durationMinutes,
    0,
  );

  const visibleTrainings = trainings.filter(
    (training) => matchesDuration(training.durationMinutes, filter),
  );
  let displayedTrainings = visibleTrainings;

  if (sortOrder === 'newest') {
    displayedTrainings = [...visibleTrainings].sort((first, second) =>
      second.date.localeCompare(first.date),
    );
  } else if (sortOrder === 'longest') {
    displayedTrainings = [...visibleTrainings].sort((first, second) =>
      second.durationMinutes - first.durationMinutes,
    );
  }

  const selectedFilterLabel = durationFilters.find((option) => option.value === filter)?.label;

  if (status !== 'ready') return <JournalState />;

  return (
    <FlatList
      key={columns}
      numColumns={columns}
      columnWrapperStyle={columns > 1 ? styles.row : undefined}
      style={styles.screen}
      contentInsetAdjustmentBehavior="automatic"
      data={displayedTrainings}
      refreshing={refreshing}
      onRefresh={handleRefresh}
      keyExtractor={(training) => training.id}
      renderItem={({ item }) => (
        <TrainingCard
          training={item}
          onPress={() => router.push({
            pathname: '/training/[id]',
            params: { id: item.id, ...(filter !== 'all' ? { from: filter } : {}) },
          })}
          style={{ width: cardWidth }}
          onLongPress={() => confirmDelete(item)}
        />
      )}
      ListHeaderComponent={
        <View style={styles.headerContent}>
          <Text style={styles.heading}>Your training journal</Text>
          <Text style={styles.summary}>
            {trainings.length} sessions · {totalMinutes} minutes
          </Text>
          <View style={styles.chips}>
            {durationFilters.map(({ value, label }) => (
              <FilterChip
                key={value}
                label={label}
                selected={filter === value}
                onPress={() => setFilter(value)}
              />
            ))}
          </View>
          <View style={styles.chips}>
            {sortOptions.map(({ value, label }) => (
              <FilterChip
                key={value}
                label={label}
                selected={sortOrder === value}
                onPress={() => setSortOrder(value)}
              />
            ))}
          </View>
          {refreshError !== '' && (
            <Text accessibilityRole="alert" style={styles.refreshError}>{refreshError}</Text>
          )}
        </View>
      }
      ListHeaderComponentStyle={styles.header}
      ListEmptyComponent={
        <EmptyState
          title={filter === 'all' ? 'No trainings yet' : 'No trainings for ' + selectedFilterLabel}
          message={filter === 'all' ? 'Your trainings will appear here.' : 'Choose another duration.'}
        />
      }
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: SCREEN_PADDING + insets.bottom },
      ]}
    />
  );
}

const createStyles = (theme: Theme) => StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.background,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: SCREEN_PADDING,
  },
  retryButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: theme.primary,
  },
  retryText: {
    color: theme.onPrimary,
    fontWeight: '700',
  },
  content: {
    flexGrow: 1,
    padding: SCREEN_PADDING,
  },
  headerContent: {
    gap: 12,
  },
  header: {
    marginBottom: 16,
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: theme.text,
  },
  summary: {
    color: theme.muted,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  refreshError: {
    color: theme.danger,
  },
  row: {
    gap: CARD_GAP,
  },
  separator: {
    height: CARD_GAP,
  },
});
