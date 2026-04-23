import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AppStackParamList } from "../../navigation/AppNavigator";
import { useMovieDetails, useMovieCredits } from "../../hooks/useMovies";
import { useFavoritesStore } from "../../store/favoritesStore";
import { Ionicons } from "@expo/vector-icons";

type Props = NativeStackScreenProps<AppStackParamList, "MovieDetail">;

export default function MovieDetailScreen({ route, navigation }: Props) {
  const { movieId } = route.params;
  const { data: movie, isLoading: loadingMovie } = useMovieDetails(movieId);
  const { data: credits, isLoading: loadingCredits } = useMovieCredits(movieId);
  const { addFavorite, removeFavorite, isFavorite } = useFavoritesStore();

  const isLoading = loadingMovie || loadingCredits;

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#ef4444" />
      </View>
    );
  }

  if (!movie) return null;

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w780${movie.backdrop_path}`
    : null;

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
    : null;

  const year = movie.release_date?.split("-")[0];
  const rating = movie.vote_average.toFixed(1);
  const runtime = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}min`
    : null;

  const cast = credits?.cast?.slice(0, 15) ?? [];
  const favorited = isFavorite(movie.id);

  const handleFavorite = () => {
    if (favorited) {
      removeFavorite(movie.id);
    } else {
      addFavorite({
        id: movie.id,
        title: movie.title,
        overview: movie.overview,
        poster_path: movie.poster_path,
        backdrop_path: movie.backdrop_path,
        vote_average: movie.vote_average,
        release_date: movie.release_date,
        genre_ids: movie.genres?.map((g) => g.id) ?? [],
      });
    }
  };

  return (
    <ScrollView
      className="flex-1 bg-white"
      showsVerticalScrollIndicator={false}
    >
      <View className="relative">
        {backdropUrl ? (
          <Image
            source={{ uri: backdropUrl }}
            className="w-full h-56"
            resizeMode="cover"
          />
        ) : (
          <View className="w-full h-56 bg-gray-200" />
        )}

        <TouchableOpacity
          className="absolute top-12 left-4 bg-black/50 rounded-full w-10 h-10 items-center justify-center"
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={20} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity
          className="absolute top-12 right-4 bg-black/50 rounded-full w-10 h-10 items-center justify-center"
          onPress={handleFavorite}
        >
          <View>
            <Ionicons
              name={favorited ? "heart" : "heart-outline"}
              size={20}
              color={favorited ? "#ef4444" : "#fff"}
            />
          </View>
        </TouchableOpacity>
      </View>

      <View className="px-4 -mt-10">
        <View className="flex-row gap-4">
          {posterUrl ? (
            <Image
              source={{ uri: posterUrl }}
              className="w-24 h-36 rounded-xl"
              resizeMode="cover"
            />
          ) : (
            <View className="w-24 h-36 rounded-xl bg-gray-200" />
          )}

          <View className="flex-1 pt-12">
            <Text className="text-lg font-bold text-gray-900" numberOfLines={2}>
              {movie.title}
            </Text>

            <View className="flex-row items-center gap-2 mt-1 flex-wrap">
              {year && <Text className="text-xs text-gray-500">{year}</Text>}
              {runtime && (
                <Text className="text-xs text-gray-500">• {runtime}</Text>
              )}
              <Text className="text-xs text-yellow-500">★ {rating}</Text>
            </View>

            <View className="flex-row flex-wrap gap-1 mt-2">
              {movie.genres?.map((genre) => (
                <View
                  key={genre.id}
                  className="bg-red-50 border border-red-200 rounded-full px-2 py-1"
                >
                  <Text className="text-xs text-red-600">{genre.name}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View className="mt-4">
          <Text className="text-base font-bold text-gray-900 mb-2">
            Sinopse
          </Text>
          <Text className="text-sm text-gray-600 leading-6">
            {movie.overview || "Sinopse não disponível."}
          </Text>
        </View>

        {cast.length > 0 && (
          <View className="mt-6 mb-8">
            <Text className="text-base font-bold text-gray-900 mb-3">
              Elenco
            </Text>
            <FlatList
              data={cast}
              keyExtractor={(item) => item.id.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => {
                const photoUrl = item.profile_path
                  ? `https://image.tmdb.org/t/p/w185${item.profile_path}`
                  : null;

                return (
                  <View className="mr-3 w-16 items-center">
                    {photoUrl ? (
                      <Image
                        source={{ uri: photoUrl }}
                        className="w-16 h-16 rounded-full"
                        resizeMode="cover"
                      />
                    ) : (
                      <View className="w-16 h-16 rounded-full bg-gray-200 items-center justify-center">
                        <Text className="text-gray-400 text-xs">?</Text>
                      </View>
                    )}
                    <Text
                      className="text-xs text-gray-900 text-center mt-1"
                      numberOfLines={2}
                    >
                      {item.name}
                    </Text>
                    <Text
                      className="text-xs text-gray-400 text-center"
                      numberOfLines={1}
                    >
                      {item.character}
                    </Text>
                  </View>
                );
              }}
            />
          </View>
        )}
      </View>
    </ScrollView>
  );
}
