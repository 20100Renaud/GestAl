import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import Button from "../components/ui/Button";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <Button
    variant="dark_blue"
      onClick={scrollToTop}
      aria-label="Retour en haut de page"
      title="Retour en haut"
      className="
        fixed bottom-12 right-2 sm:right-6 z-50
        flex h-12 w-12
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-xl
      "
    >
      <ArrowUp size={22} strokeWidth={2.5} />
    </Button>
  );
}
