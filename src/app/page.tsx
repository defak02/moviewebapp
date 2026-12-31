"use client";
import Image from "next/image";
import { ModeToggle } from "./components/toggler";
import Section from "./movies/movie";
import { useEffect, useState } from "react";
import { MovieCard } from "./components/MovieCard";
import { Heropage } from "./components/heropage";
import Header from "./components/header";
import Hall from "./components/hall";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5NmMyNzg4NjBjZDc3MGU4ZWU4NWMyODQ2NTM2NTQ4OSIsIm5iZiI6MTc5Nzk5NDQ0Ni43MTQsInN1YiI6IjZiMmIzN2NlNzhkNjNiY2RhNjhmOTcyYSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.FmRdjq62rlF4Za59dNv9Js5pZJwCkyIo501dH_cH2EM",
    },
  };

  useEffect(() => {
    const getMovies = async () => {
      const movieData = await fetch(
        "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
        options,
      ).then((res) => res.json());
      console.log("MOVIE DATA", movieData);
      setMovies(movieData.results);
    };

    const getGenres = async () => {
      const genreData = await fetch(
        "https://api.themoviedb.org/3/genre/movie/list",
        options,
      ).then((res) => res.json());
      console.log("genreDara", genreData);
      setGenres(genreData.genres);
    };
    getGenres();
    getMovies();
  }, []);

  return (
    <div className="flex flex-col gap-10">
      <Header />
      <div className="">
        <Heropage movies={movies} />;
      </div>
      <Hall />
      <div className="w-full max-w-7xl flex flex-wrap items-center m-auto gap-6 ">
        {movies.map((movie) => {
          return <MovieCard movie={movie} key={movie.id} genres={genres} />;
        })}
      </div>
    </div>
  );
}
