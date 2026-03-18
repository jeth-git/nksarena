import React from 'react';

interface Movie {
  id: number;
  title: string;
  image: string;
}

const MOVIES: Movie[] = [
  { id: 1, title: "Interstellar", image: "https://image.tmdb.org" },
  { id: 2, title: "Inception", image: "https://image.tmdb.org" },
  { id: 3, title: "The Dark Knight", image: "https://image.tmdb.org" },
  { id: 4, title: "Oppenheimer", image: "https://image.tmdb.org" },
  { id: 5, title: "Dune", image: "https://image.tmdb.org" },
];

const MovieSlider: React.FC = () => {
  // On double la liste pour l'effet infini
  const list = [...MOVIES, ...MOVIES];

  return (
    <section className="relative w-full overflow-hidden bg-black py-12">
      {/* 1. Effets de fondu sur les côtés (Gradient Masks) */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-black to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-black to-transparent" />

      {/* 2. Conteneur animé */}
      <div className="flex w-max animate-infinite-scroll gap-4 px-4 hover:[animation-play-state:paused]">
        {list.map((movie, index) => (
          <div 
            key={`${movie.id}-${index}`}
            className="group relative h-48 w-80 cursor-pointer overflow-hidden rounded-xl bg-gray-900 transition-all duration-500 hover:scale-105 hover:ring-2 hover:ring-primary"
          >
            {/* Image du film */}
            <img 
              src={movie.image} 
              alt={movie.title}
              className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-60"
            />

            {/* Overlay Texte (apparaît au hover) */}
            <div className="absolute inset-0 flex items-end p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-t from-black/80 to-transparent">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider">
                {movie.title}
                {index}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MovieSlider;
