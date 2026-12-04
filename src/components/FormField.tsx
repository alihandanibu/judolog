import type { Ref } from 'react';
import { StyleSheet, Text, TextInput, View, type TextInputProps, type TextInputInstance } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

type Props = TextInputProps & {
  label: string;
  error?: string;
  inputRef?: Ref<TextInputInstance>;
};

export default function FormField({ label, error, inputRef, style, ...inputProps }: Props) {
  const theme = useTheme();
  return (
    <View style={styles.group}>
      <Text style={[styles.label, { color: theme.text }]}>{label}</Text>
      <TextInput
        {...inputProps}
        ref={inputRef}
        accessibilityLabel={label}
        placeholderTextColor={theme.muted}
        style={[styles.field, {
          color: theme.text,
          backgroundColor: theme.card,
          borderColor: error ? theme.danger : theme.border,
        }, style]}
      />
      {error ? <Text style={[styles.error, { color: theme.danger }]}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  group: { gap: 6 },
  label: { fontSize: 15, fontWeight: '600' },
  field: { borderWidth: 1, borderRadius: 10, minHeight: 48, paddingHorizontal: 12, fontSize: 16 },
  error: { fontSize: 13 },
});
