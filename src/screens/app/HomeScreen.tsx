import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {
  View,
  Text,
  ActivityIndicator,
  FlatList,
  ScrollView,
} from "react-native";
import { AppStackParamList } from "../../navigation/AppNavigator";
import { useNavigation } from "@react-navigation/native";
import { usePopularMovies, useTrendingMovies } from "../../hooks/useMovies";
import MovieCard from "../../components/MovieCard";

type NavigationProp = NativeStackNavigationProp<AppStackParamList>;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();

  const { data: popular, isLoading: loadingPopular } = usePopularMovies();
  const { data: trending, isLoading: loadingTrendings } = useTrendingMovies();

  const isLoading = loadingPopular || loadingTrendings;

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#ef4444" />
      </View>
    );
  }

  return (
    <ScrollView
      className="flex-1 bg-white"
      showsVerticalScrollIndicator={false}
    >
      <View className="px-4 pt-14 pb-4">
        <Text className="text-2xl font-bold text-gray-900">MovieHub</Text>
        <Text className="text-sm text-gray-500 mt-1">
          O que vamos assistir hoje?
        </Text>
      </View>

      <View className="mb-6">
        <Text className="text-lg font-bold text-gray-900 px-4 mb-3">
          Em alta essa semana
        </Text>
        <FlatList
          data={trending?.results}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
          renderItem={({ item, index }) => (
            <MovieCard
              movie={item}
              index={index}
              onPress={() =>
                navigation.navigate("MovieDetail", { movieId: item.id })
              }
            />
          )}
        />
      </View>

      <View className="mb-6">
        <Text className="text-lg font-bold text-gray-900 px-4 mb-3">
          Populares
        </Text>
        <FlatList
          data={popular?.results}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
          renderItem={({ item, index }) => (
            <MovieCard
              movie={item}
              index={index}
              onPress={() =>
                navigation.navigate("MovieDetail", { movieId: item.id })
              }
            />
          )}
        />
      </View>
    </ScrollView>
  );
}
