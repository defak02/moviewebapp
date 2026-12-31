import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Kino } from "../../components/ui/MovieTypes/type";

export function Heropage({ movies }: { movies: Kino[] }) {
  return (
    <Carousel className="w-full max-w-7xl h-150 m-auto mt-20">
      <CarouselContent>
        {movies.map((movie) => (
          <CarouselItem key={movie.id}>
            <div className="p-1">
              <Card>
                <CardContent
                  className="flex w-full max-w-7xl h-140 items-start justify-center p-6 bg-center bg-cover flex-col"
                  style={{
                    backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
                  }}
                >
                  <div className="flex flex-col gap-5 w-100">
                    <p>---FEATURED SCREENING</p>
                    <span className="text-7xl  font-black">{movie.title}</span>
                    <span>★{movie.vote_average}</span>
                    <span>{movie.overview}</span>
                    <div
                      className="flex
                    "
                    >
                      <button className="bg-red-800 flex justify-center items-center p-2 rounded-sm hover:bg-red-900 cursor-pointer">
                        Get Tickets →
                      </button>
                      <button>browse </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
