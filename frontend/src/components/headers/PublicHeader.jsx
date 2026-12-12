import { Link } from "react-router-dom";
import { House, LogIn } from "lucide-react";
import Button from "../ui/Button.jsx";

export default function PublicHeader({ variant = "tologin" }) {
  const isHome = variant === "tologin";

  return (
    <header className="sticky top-0 border-b border-blue-200 bg-white w-full z-50 shadow">
      <div
        className="mx-auto flex min-h-[72px] max-w-7xl
        items-center justify-between gap-4 px-6"
      >
        {/* Logo */}
        <Link to="/home" className="shrink-0">
          <h1 className="text-2xl font-bold text-blue-950">GestAL</h1>

          <p className="text-xs text-blue-500">
            Gestion de consultations animales
          </p>
        </Link>

        {/* Navigation */}
        <Link to={isHome ? "/login" : "/home"}>
          <Button variant="dark_blue">
            {isHome ? (
              <>
                Connexion
                <LogIn size={17} className="ml-2" />
              </>
            ) : (
              <>
                <House size={17} className="mr-2" />
                Accueil
              </>
            )}
          </Button>
        </Link>
      </div>
    </header>
  );
}
