import React from "react";
import { GenreType, Kino } from "../../components/ui/MovieTypes/type";
import Link from "next/link";

export const MovieCard = ({
  movie,
  genres,
}: {
  movie: Kino;
  genres: GenreType[];
}) => {
  const exactGenre = genres.filter((genre) =>
    movie.genre_ids.includes(genre.id),
  );

  return (
    <Link
      href={`/detail/${movie.id}`}
      className="w-[18%] cursor-pointer h-full rounded-2xl border border-grey text-black bg-amber-50   dark:bg-gray-900 dark:text-amber hover:border-white shadow-[0px_0px_15px_3px_rgba(78,65,9,0.897)]"
    >
      <div
        className="aspect-2/3 transition-shadow hover:shadow-[0px_0px_15px_3px_rgba(78,65,9,0.897)] rounded-2xl overflow-hidden bg-cover bg-center border border-gray-300 flex items-start flex-col justify-end p-2"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/w500${movie.poster_path})`,
        }}
      >
        <p className="bg-gray-900 text-white text-xs h-6 px-2.5 flex justify-center items-center rounded-full">
          ⭐ {movie.vote_average}
        </p>
      </div>

      <div className="p-2 h-20 dark:text-white text-lg flex flex-col gap-3 ">
        <h1 className="line-clamp-2 font-serif">{movie.title}</h1>

        <div className="text-[10px] flex gap-2 font-serif line-clamp-1">
          {exactGenre.map((genre) => {
            return <div>{genre.name}</div>;
          })}
        </div>
      </div>
      <div className="border-t border-gray-300 p-1 ml-3 mr-3 border-dashed  dark:text-white">
        🕒 Daily · 10:00
      </div>
    </Link>
  );
};
