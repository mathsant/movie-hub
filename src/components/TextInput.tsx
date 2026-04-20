import { useState } from "react";
import {
  TextInputProps,
  TextInput as RNTextInput,
  View,
  Text,
  StyleSheet,
} from "react-native";

type Props = TextInputProps & {
  error?: string;
};

export default function AppTextInput({ error, ...props }: Props) {
  const [focused, setIsFocused] = useState<boolean>(false);

  return (
    <View className="mb-4">
      <RNTextInput
        style={[styles.input, focused && styles.focused, error && styles.error]}
        placeholderTextColor="#9ca3af"
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...props}
      />
      {error && <Text className="text-red-500 text-xs mt-1">{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    color: "#111827",
    backgroundColor: "#ffffff",
  },
  focused: {
    borderColor: "#ef4444",
    backgroundColor: "#fff1f2",
  },
  error: {
    borderColor: "#ef4444",
    backgroundColor: "#fff1f2",
  },
});
