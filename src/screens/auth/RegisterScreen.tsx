import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AuthStackParamList } from "../../navigation/AuthNavigator";
import { RegisterFormData } from "../../types/auth.types";
import AppTextInput from "../../components/TextInput";

const registerSchema = z
  .object({
    name: z.string().min(2, "Nome muito curto"),
    email: z.string().email("E-mail invalido"),
    password: z.string().min(6, "Minimo de 6 caracteres"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password !== data.confirmPassword, {
    message: "As senhas nao coincidem",
    path: ["confirmPassword"],
  });

type Props = NativeStackScreenProps<AuthStackParamList, "Register">;

export default function RegisterScreen({ navigation }: Props) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = (data: RegisterFormData) => {
    console.log("Register data:", data);
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View className="flex-1 bg-white px-6 py-12 justify-center">
        <Text className="text-4xl font-bold text-red-600 text-center mb-2">
          MovieHub
        </Text>
        <Text className="text-base text-gray-500 text-center mb-8">
          Crie sua conta
        </Text>

        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, value } }) => (
            <View className="mb-4">
              <AppTextInput
                className={`border rounded-lg p-4 text-base ${errors.name ? "border-red-500" : "border-gray-300"}`}
                placeholder="Nome completo"
                onChangeText={onChange}
                value={value}
                error={errors.name?.message}
              />
            </View>
          )}
        />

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

        <Controller
          control={control}
          name="confirmPassword"
          render={({ field: { onChange, value } }) => (
            <View className="mb-4">
              <AppTextInput
                className={`border rounded-lg p-4 text-base ${errors.confirmPassword ? "border-red-500" : "border-gray-300"}`}
                placeholder="Confirmar senha"
                onChangeText={onChange}
                value={value}
                secureTextEntry
                error={errors.confirmPassword?.message}
              />
            </View>
          )}
        />

        <TouchableOpacity
          className="bg-red-600 rounded-lg py-4 items-center mt-2 mb-4"
          onPress={handleSubmit(onSubmit)}
        >
          <Text className="text-white text-base font-bold">Cadastrar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
          <Text className="text-red-600 text-center font-semibold">
            Já tem conta? Entre aqui
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
