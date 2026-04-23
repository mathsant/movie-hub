import api from "./api";
import {
  MovieResponse,
  Movie,
  CreditsResponse,
  MovieDetails,
} from "../types/movie.types";

export const movieService = {
  getPopular: async (page = 1): Promise<MovieResponse> => {
    const { data } = await api.get("/movie/popular", {
      params: { language: "pt-BR", page },
    });

    return data;
  },

  getTrending: async (): Promise<MovieResponse> => {
    const { data } = await api.get("/trending/movie/week", {
      params: { language: "pt-BR" },
    });

    return data;
  },

  getDetails: async (id: number): Promise<MovieDetails> => {
    const { data } = await api.get(`/movie/${id}`, {
      params: { language: "pt-BR" },
    });

    return data;
  },

  getCredits: async (id: number): Promise<CreditsResponse> => {
    const { data } = await api.get(`/movie/${id}/credits`, {
      params: { language: "pt-BR" },
    });

    return data;
  },

  search: async (query: string, page = 1): Promise<MovieResponse> => {
    const { data } = await api.get("/search/movie", {
      params: { query, language: "pt-BR", page },
    });

    return data;
  },
};
