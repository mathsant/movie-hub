import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AuthStackParamList } from "../../navigation/AuthNavigator";
import { LoginFormData } from "../../types/auth.types";
import AppTextInput from "../../components/TextInput";
import { useAuthStore } from "../../store/authStore";
import { useState } from "react";

const loginSchema = z.object({
  email: z.string().email("E-mail inválido"),
  password: z.string().min(6, "Minimo de 6 caracteres"),
});

type Props = NativeStackScreenProps<AuthStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
  const login = useAuthStore((state) => state.login);

  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginFormData) => {
    try {
      setError("");
      setLoading(true);
      await login(data.email, data.password);
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-white px-6 justify-center">
      <Text className="text-4xl font-bold text-red-600 text-center mb-2">
        MovieHub
      </Text>
      <Text className="text-base text-gray-500 text-center mb-8">
        Entre na sua conta
      </Text>

      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <View className="mb-4">
            <AppTextInput
              className={`border rounded-lg p-4 text-base ${errors.email ? "border-red-500" : "border-gray-300"}`}
              placeholder="E-mail"
              onChangeText={onChange}
              value={value}
              keyboardType="email-address"
              autoCapitalize="none"
              error={errors.email?.message}
            />
          </View>
        )}
      />

      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value } }) => (
          <View className="mb-4">
            <AppTextInput
              className={`border rounded-lg p-4 text-base ${errors.password ? "border-red-500" : "border-gray-300"}`}
              placeholder="Senha"
              onChangeText={onChange}
              value={value}
              secureTextEntry
              error={errors.password?.message}
            />
          </View>
        )}
      />

      {error !== "" && (
        <Text className="text-red-500 text-sm text-center mb-4">{error}</Text>
      )}

      <TouchableOpacity
        className="bg-red-600 rounded-lg py-4 items-center mt-2 mb-4"
        onPress={handleSubmit(onSubmit)}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-white text-base font-bold">Entrar</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Register")}>
        <Text className="text-red-500 text-center text-sm">
          Não tem conta? Cadastre-se
        </Text>
      </TouchableOpacity>
    </View>
  );
}
