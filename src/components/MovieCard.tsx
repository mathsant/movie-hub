import { TouchableOpacity, Image, Text, View } from "react-native";
import { Movie } from "../types/movie.types";

type Props = {
  movie: Movie;
  onPress: () => void;
  index?: number;
};

export default function MovieCard({ movie, onPress }: Props) {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
    : null;

  const rating = movie.vote_average.toFixed(1);

  return (
    <View className="mr-3">
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        <View className="w-36">
          {posterUrl ? (
            <Image
              source={{ uri: posterUrl }}
              className="w-36 h-52 rounded-xl"
              resizeMode="cover"
            />
          ) : (
            <View className="w-36 h-52 rounded-xl bg-gray-200 items-center justify-center">
              <Text className="text-gray-400 text-xs">Sem imagem</Text>
            </View>
          )}

          <View className="mt-2">
            <Text
              className="text-sm font-medium text-gray-900"
              numberOfLines={1}
            >
              {movie.title}
            </Text>
            <Text className="text-xs text-yellow-500 mt-1">★ {rating}</Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
}
