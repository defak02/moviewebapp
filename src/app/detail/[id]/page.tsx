"use client";

import { Movies } from "@/app/movies/movie";
import { GenreType, Kino } from "@/components/ui/MovieTypes/type";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const DetailId = () => {
  const params = useParams();
  const [movie, setMovie] = useState<Kino & { genres: GenreType[] }>();

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5NmMyNzg4NjBjZDc3MGU4ZWU4NWMyODQ2NTM2NTQ4OSIsIm5iZiI6MTc5Nzk5NDQ0Ni43MTQsInN1YiI6IjZiMmIzN2NlNzhkNjNiY2RhNjhmOTcyYSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.FmRdjq62rlF4Za59dNv9Js5pZJwCkyIo501dH_cH2EM",
    },
  };

  useEffect(() => {
    const getMovieDetail = async () => {
      if (!params.id) return;
      const movieData = await fetch(
        `https://api.themoviedb.org/3/movie/${params.id}?language=en-US`,
        options,
      ).then((res) => res.json());

      setMovie(movieData);
      console.log("hii", movieData);
    };

    getMovieDetail();
  }, [params.id]);

  //   if (!movie) return <div>Loading...</div>;

  return (
    <div>
      <div
        className="flex bg-center bg-cover "
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${movie?.backdrop_path})`,
        }}
      >
        <div className="flex  items-start justify-end  ">
          <img
            className=""
            src={`https://image.tmdb.org/t/p/w500${movie?.poster_path}`}
            alt=""
          />
          <div>
            <h1 className="mb-10 text-7xl font-serif">{movie?.title}</h1>

            <div className="flex gap-10 ">
              <p> ⭐ {movie?.vote_average}</p>
              <div className="flex gap-3 ">
                {movie?.genres?.map((genre) => (
                  <span key={genre.id}>{genre.name}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div></div>
    </div>
  );
};

export default DetailId;
