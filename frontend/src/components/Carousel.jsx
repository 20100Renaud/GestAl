import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";

const SLIDE_DURATION = 4000;

// Récupération automatique de toutes les images des prestataires
const imagesModules = import.meta.glob(
  "../assets/images/*/*.{webp,png,jpg,jpeg}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

export default function Carousel({ prestataireId }) {
  // Correspondance entre identifiant et dossier
  const dossiers = {
    mj: "MJ",
    ss: "SS",
  };

  const dossier = dossiers[prestataireId];

  // Récupération des images du dossier correspondant
  const album = Object.entries(imagesModules)
    .filter(([path]) => {
      return path.includes(`/images/${dossier}/`);
    })
    .map(([, image]) => image);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);

  // Suivant
  const next = () => {
    setCurrentIndex((current) => (current + 1) % album.length);
    setProgress(0);
    setElapsedTime(0);
  };

  // Précedent
  const previous = () => {
    setCurrentIndex((current) =>
      current === 0 ? album.length - 1 : current - 1,
    );
    setProgress(0);
    setElapsedTime(0);
  };

  // Réinitialisation si le prestataire change
  useEffect(() => {
    setCurrentIndex(0);
    setProgress(0);
    setIsPaused(false);
  }, [prestataireId]);

  // Défilement automatique
  useEffect(() => {
    if (isPaused || album.length <= 1) return;

    const startTime = Date.now() - elapsedTime;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const percentage = Math.min(100, (elapsed / SLIDE_DURATION) * 100);

      setProgress(percentage);
      setElapsedTime(elapsed);

      if (elapsed >= SLIDE_DURATION) {
        setCurrentIndex((current) => (current + 1) % album.length);
        setProgress(0);
        setElapsedTime(0);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [currentIndex, isPaused, prestataireId]);

  // Pause / Lecture
  const togglePause = () => {
    setIsPaused((paused) => {
      if (paused) {
        setElapsedTime(SLIDE_DURATION * 0.9);
        setProgress(90);
        return false;
      }

      return true;
    });
  };

  // Navigation clavier
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  // Aucun album disponible
  if (album.length === 0) {
    return (
      <div className="flex aspect-square w-full max-w-md items-center justify-center rounded-3xl bg-blue-50 text-blue-500">
        Aucune photo disponible.
      </div>
    );
  }

  return (
    <div className="w-full max-w-md shrink-0 rounded-3xl border border-blue-200 bg-white p-3 shadow-lg lg:w-[450px]">
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl">
        <img
          src={album[currentIndex]}
          alt={`Photo ${currentIndex + 1}`}
          onClick={togglePause}
          className="absolute inset-0 h-full w-full object-contain transition-opacity duration-500 cursor-pointer"
          title={
            isPaused ? "Cliquer pour reprendre" : "Cliquer pour mettre en pause"
          }
        />

        {/* Pause / Lecture */}
        <button
          type="button"
          onClick={togglePause}
          className="absolute h-8 w-8 rounded-full left-2 top-2 bg-black/60 z-10 hover:bg-black/70 cursor-pointer flex justify-center items-center text-white"
          aria-label={isPaused ? "Lire le diaporama" : "Mettre en pause"}
        >
          {isPaused ? (
            <Play size={16} strokeWidth={2.75} />
          ) : (
            <Pause size={18} strokeWidth={2.75} />
          )}
        </button>

        {/* Compteur */}
        <div className="absolute right-2 top-2 z-10 rounded-full bg-black/60 px-2 py-1 text-sm text-white">
          {currentIndex + 1} / {album.length}
        </div>

        {/* Précédent */}
        <button
          type="button"
          onClick={() => {
            previous();
            setIsPaused(true);
          }}
          className="absolute h-12 rounded-full left-2 top-1/2 z-10 -translate-y-1/2 text-white bg-black/60 hover:bg-black/70 cursor-pointer"
          aria-label="Photo précédente"
        >
          <ChevronLeft size={20} strokeWidth={2.75} />
        </button>

        {/* Suivant */}
        <button
          type="button"
          onClick={() => {
            next();
            setIsPaused(true);
          }}
          className="absolute h-12 rounded-full right-2 top-1/2 z-10 -translate-y-1/2 text-white bg-black/60 hover:bg-black/70 cursor-pointer"
          aria-label="Photo suivante"
        >
          <ChevronRight size={20} strokeWidth={2.75} />
        </button>

        {/* Barre de progression */}
        <div className="absolute bottom-0 left-0 z-10 h-0.5 w-full overflow-hidden bg-white/40">
          <div
            className="h-full bg-blue-900"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
