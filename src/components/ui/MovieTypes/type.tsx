import { JSX } from "react/jsx-runtime";

export type Kino = {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
  popularity: number;
  adult: boolean;
  original_language: string;
};

export type GenreType = {
  id: number;
  name: string;
};
