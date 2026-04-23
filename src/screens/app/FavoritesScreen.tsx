import { View, Text, FlatList, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AppStackParamList } from "../../navigation/AppNavigator";
import { useFavoritesStore } from "../../store/favoritesStore";
import { Ionicons } from "@expo/vector-icons";

type NavigationProp = NativeStackNavigationProp<AppStackParamList>;

export default function FavoritesScreen() {
  const navigation = useNavigation<NavigationProp>();

  const { favorites, removeFavorite } = useFavoritesStore();

  if (favorites.length === 0) {
    return (
      <View className="flex-1 bg-white items-center justify-center px-8">
        <Ionicons name="heart-outline" size={64} color="#d1d5db" />
        <Text className="text-lg font-bold text-gray-900 mt-4">
          Nenhum favorito ainda
        </Text>
        <Text className="text-sm text-gray-500 text-center mt-2">
          Explore filmes e adicione aos seus favoritos
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      <View className="px-4 pt-14 pb-4">
        <Text className="text-2xl font-bold text-gray-900">Favoritos</Text>
        <Text className="text-sm text-gray-500 mt-1">
          {favorites.length} {favorites.length === 1 ? "filme" : "filmes"}
        </Text>
      </View>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const posterUrl = item.poster_path
            ? `https://image.tmdb.org/t/p/w185${item.poster_path}`
            : null;
          const rating = item.vote_average.toFixed(1);
          const year = item.release_date?.split("-")[0];

          return (
            <TouchableOpacity
              className="flex-row mb-4"
              activeOpacity={0.8}
              onPress={() =>
                navigation.navigate("MovieDetail", { movieId: item.id })
              }
            >
              {posterUrl ? (
                <Image
                  source={{ uri: posterUrl }}
                  className="w-16 h-24 rounded-lg"
                  resizeMode="cover"
                />
              ) : (
                <View className="w-16 h-24 rounded-lg bg-gray-200 items-center justify-center">
                  <Text className="text-gray-400 text-xs">?</Text>
                </View>
              )}

              <View className="flex-1 ml-3 justify-center">
                <Text
                  className="text-base font-medium text-gray-900"
                  numberOfLines={2}
                >
                  {item.title}
                </Text>
                <Text className="text-sm text-gray-500 mt-1">{year}</Text>
                <Text className="text-sm text-yellow-500 mt-1">★ {rating}</Text>
              </View>

              <TouchableOpacity
                className="items-center justify-center pl-2"
                onPress={() => removeFavorite(item.id)}
              >
                <Ionicons name="heart" size={22} color="#ef4444" />
              </TouchableOpacity>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}
