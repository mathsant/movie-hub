import { Image, Text, TouchableOpacity, View } from "react-native";
import { Movie } from "../types/movie.types";

type Props = {
  movie: Movie;
  onPress: () => void;
};

export default function MovieCard({ movie, onPress }: Props) {
  const posterURL = movie.poster_path
    ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
    : null;

  const rating = movie.vote_average.toFixed(1);

  return (
    <TouchableOpacity onPress={onPress} className="mr-3" activeOpacity={0.8}>
      <View className="w-36">
        {posterURL ? (
          <Image
            source={{ uri: posterURL }}
            className="w-36 h-52 rounded-xl"
            resizeMode="cover"
          />
        ) : (
          <View className="w-36 h-52 rounded-xl bg-gray-200 items-center justify-center">
            <Text className="text-gray-400 text-xs">Sem imagem</Text>
          </View>
        )}
      </View>

      <View className="mt-2">
        <Text className="text-sm font-medium text-gray-900" numberOfLines={1}>
          {movie.title}
        </Text>
        <Text className="text-xs text-yellow-500 mt-1">* {rating}</Text>
      </View>
    </TouchableOpacity>
  );
}
