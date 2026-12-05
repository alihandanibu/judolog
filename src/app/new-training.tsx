import { useRef, useState } from 'react';
import { router, Stack } from 'expo-router';
import { useHeaderHeight } from 'expo-router/react-navigation';
import {
  KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, Switch, ActivityIndicator, View,
  type TextInputInstance,
} from 'react-native';
import FormField from '@/components/FormField';
import FilterChip from '@/components/FilterChip';
import { useTheme } from '@/hooks/use-theme';
import { validateTraining } from '@/utils/validate-training';
import { saveTraining } from '@/data/api';
import type { TrainingFormValues, TrainingSession } from '@/types';

const initialValues: TrainingFormValues = {
  title: '',
  date: '',
  duration: '',
  techniques: '',
  focus: '',
  addNotes: false,
  notes: '',
};

export default function NewTrainingRoute() {
  const theme = useTheme();

  const [values, setValues] = useState<TrainingFormValues>(initialValues);

  const dateRef = useRef<TextInputInstance>(null);

  const techniquesRef = useRef<TextInputInstance>(null);

  const durationRef = useRef<TextInputInstance>(null);

  const [triedSave, setTriedSave] = useState(false);

  const errors = validateTraining(values);

  const [saving, setSaving] = useState(false);

  const savingRef = useRef(false);

  const headerHeight = useHeaderHeight();

  function set<K extends keyof TrainingFormValues>(key: K, value: TrainingFormValues[K]) {
    setValues((previous) => ({ ...previous, [key]: value }));
  }

  const close = () => router.canGoBack() ? router.back() : router.replace('/');

  async function handleSave() {
    if (savingRef.current) return;
    setTriedSave(true);
    if (Object.keys(validateTraining(values)).length > 0) return;

    const session: Omit<TrainingSession, 'id'> = {
      title: values.title.trim(),
      date: values.date,
      durationMinutes: Number(values.duration.replace(',', '.')),
      focus: values.focus === '' ? undefined : values.focus,
      techniques: values.techniques.split(',').map((name) => name.trim()).filter(Boolean),
      notes: values.addNotes ? values.notes.trim() : undefined,
    };

    savingRef.current = true;
    setSaving(true);
    try {
      await saveTraining(session);
      close();
    } catch (error) {
      console.error('Could not save training', error);
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }

  return (
    <>
      <Stack.Screen options={{ title: 'New training' }} />
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={styles.content}
      >
        <Text style={[styles.title, { color: theme.text }]}>New training</Text>
        <FormField label="Session title" placeholder="e.g. Randori practice" value={values.title} onChangeText={(value) => set('title', value)} autoCapitalize="sentences" returnKeyType="next" submitBehavior="submit" onSubmitEditing={() => dateRef.current?.focus()} error={triedSave ? errors.title : undefined} />
        <FormField label="Date (YYYY-MM-DD)" placeholder="2026-12-04" value={values.date} onChangeText={(value) => set('date', value)} autoCapitalize="none" keyboardType="numbers-and-punctuation" inputRef={dateRef} returnKeyType="next" submitBehavior="submit" onSubmitEditing={() => techniquesRef.current?.focus()} error={triedSave ? errors.date : undefined} />
        <FormField label="Techniques (comma-separated)" placeholder="O-soto-gari, Uchi-mata" value={values.techniques} onChangeText={(value) => set('techniques', value)} autoCapitalize="sentences" inputRef={techniquesRef} returnKeyType="next" submitBehavior="submit" onSubmitEditing={() => durationRef.current?.focus()} error={triedSave ? errors.techniques : undefined} />
        <FormField label="Duration in minutes" placeholder="90" value={values.duration} onChangeText={(value) => set('duration', value)} keyboardType="decimal-pad" inputRef={durationRef} error={triedSave ? errors.duration : undefined} />
        <Text style={[styles.label, { color: theme.text }]}>Training focus</Text>
        <View style={styles.chips}>
          {(['Standing', 'Groundwork', 'Randori'] as const).map((focus) => (
            <FilterChip key={focus} label={focus} selected={values.focus === focus} onPress={() => set('focus', focus)} />
          ))}
        </View>
        {triedSave && errors.focus ? <Text style={{ color: theme.danger }}>{errors.focus}</Text> : null}
        <View style={styles.switchRow}>
          <Text style={[styles.label, { color: theme.text }]}>Add training notes</Text>
          <Switch value={values.addNotes} onValueChange={(value) => set('addNotes', value)} />
        </View>
        {values.addNotes ? (
          <FormField label="Notes (optional)" multiline numberOfLines={3} value={values.notes} onChangeText={(value) => set('notes', value)} />
        ) : null}
        <Pressable
          accessibilityRole="button"
          onPress={() => { void handleSave(); }}
          disabled={saving}
          style={({ pressed }) => [styles.saveButton, { backgroundColor: theme.primary, opacity: pressed || saving ? 0.7 : 1 }]}
        >
          <View style={styles.buttonContent}>{saving ? <ActivityIndicator color={theme.onPrimary} /> : null}<Text style={[styles.saveText, { color: theme.onPrimary }]}>Save training</Text></View>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={close} style={styles.cancelButton}>
          <Text style={{ color: theme.muted }}>Cancel</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 24, gap: 14, paddingBottom: 60, width: '100%', maxWidth: 680, alignSelf: 'center' },
  title: { fontSize: 26, fontWeight: '700', marginBottom: 4 },
  label: { fontSize: 15, fontWeight: '600' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  saveButton: { minHeight: 48, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginTop: 8 },
  saveText: { fontSize: 16, fontWeight: '700' },
  buttonContent: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  cancelButton: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
});
