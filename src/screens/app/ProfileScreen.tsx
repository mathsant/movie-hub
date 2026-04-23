import { View, Text, TouchableOpacity, Alert } from "react-native";
import { useAuthStore } from "../../store/authStore";
import { useFavoritesStore } from "../../store/favoritesStore";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen() {
  const { user, logout } = useAuthStore();
  const { favorites } = useFavoritesStore();

  const handleLogout = () => {
    Alert.alert("Sair", "Tem certeza que deseja sair?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Sair", style: "destructive", onPress: logout },
    ]);
  };

  const initials = user?.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <View className="flex-1 bg-white">
      <View className="px-4 pt-14 pb-4">
        <Text className="text-2xl font-bold text-gray-900">Perfil</Text>
      </View>

      <View className="items-center py-8 border-b border-gray-100">
        <View className="w-20 h-20 rounded-full bg-red-100 items-center justify-center mb-3">
          <Text className="text-2xl font-bold text-red-600">{initials}</Text>
        </View>
        <Text className="text-lg font-bold text-gray-900">{user?.name}</Text>
        <Text className="text-sm text-gray-500 mt-1">{user?.email}</Text>
      </View>

      <View className="px-4 py-6">
        <Text className="text-xs text-gray-400 uppercase tracking-widest mb-3">
          Estatísticas
        </Text>

        <View className="flex-row gap-4">
          <View className="flex-1 bg-red-50 rounded-xl p-4 items-center">
            <Text className="text-2xl font-bold text-red-600">
              {favorites.length}
            </Text>
            <Text className="text-xs text-gray-500 mt-1">Favoritos</Text>
          </View>
        </View>
      </View>

      <View className="px-4">
        <Text className="text-xs text-gray-400 uppercase tracking-widest mb-3">
          Conta
        </Text>

        <TouchableOpacity
          className="flex-row items-center py-4 border-b border-gray-100"
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={20} color="#ef4444" />
          <Text className="text-base text-red-500 ml-3">Sair da conta</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
