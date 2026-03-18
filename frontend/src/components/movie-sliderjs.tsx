import React, { useEffect, useRef, useState } from 'react';

const MOVIES = [
  { id: 1, title: "Interstellar", image: "https://image.tmdb.org" },
  { id: 2, title: "Inception", image: "https://image.tmdb.org" },
  { id: 3, title: "Dune", image: "https://image.tmdb.org" },
  { id: 4, title: "Oppenheimer", image: "https://image.tmdb.org" },
];

const MovieSliderJS: React.FC = () => {
  const [offset, setOffset] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // On double la liste pour la boucle
  const list = [...MOVIES, ...MOVIES];

  useEffect(() => {
    let animationId: number;

    const scroll = () => {
      if (!isPaused) {
        setOffset((prev) => {
          const newOffset = prev + 0.8; // Vitesse (pixels par frame)
          
          // Si on a défilé la moitié du contenu (la liste originale), on reset à 0
          if (containerRef.current && newOffset >= containerRef.current.scrollWidth / 2) {
            return 0;
          }
          return newOffset;
        });
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  return (
    <div className="relative w-full overflow-hidden bg-black py-10">
      {/* Gradients de bordure style Netflix */}
      <div className="absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-black to-transparent" />
      <div className="absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-black to-transparent" />

      {/* Le conteneur qui bouge via l'offset d'état */}
      <div 
        ref={containerRef}
        className="flex gap-4 px-4 will-change-transform"
        style={{ transform: `translateX(-${offset}px)` }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {list.map((movie, index) => (
          <div 
            key={`${movie.id}-${index}`}
            className="h-44 w-72 flex-shrink-0 cursor-pointer overflow-hidden rounded-lg bg-gray-900 transition-transform duration-300 hover:scale-105"
          >
            <img src={movie.image} alt={movie.title} className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieSliderJS;
