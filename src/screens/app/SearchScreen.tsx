import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {
  View,
  Text,
  TextInput,
  ActivityIndicator,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import { AppStackParamList } from "../../navigation/AppNavigator";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { useSearchMovies } from "../../hooks/useMovies";

type NavigationProp = NativeStackNavigationProp<AppStackParamList>;

export default function SearchScreen() {
  const [query, setQuery] = useState<string>("");

  const navigation = useNavigation<NavigationProp>();

  const { data, isLoading } = useSearchMovies(query);

  const movies = data?.results ?? [];

  return (
    <View className="flex-1 bg-white">
      <View className="px-4 pt-14 pb-4">
        <Text className="text-2xl font-bold text-gray-900 mb-4">Buscar</Text>
        <TextInput
          className="bg-gray-100 rounded-xl px-4 py-3 text-base text-gray-900"
          placeholder="Buscar filmes..."
          placeholderTextColor="#9ca3af"
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
        />
      </View>

      {isLoading && (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#ef4444" />
        </View>
      )}

      {!isLoading && query.length > 2 && movies.length === 0 && (
        <View className="flex-1 items-center justify-center">
          <Text className="text-gray-400 text-base">
            Nenhum filme encontrado
          </Text>
        </View>
      )}

      {!isLoading && query.length <= 2 && (
        <View className="flex-1 items-center justify-center">
          <Text className="text-gray-400 text-base">
            Digite ao menos 3 caracteres
          </Text>
        </View>
      )}

      <FlatList
        data={movies}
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
                <Text className="text-xs text-gray-400 mt-1" numberOfLines={2}>
                  {item.overview}
                </Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}
