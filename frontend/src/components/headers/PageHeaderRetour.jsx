import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const PageHeaderRetour = ({ to, label = "Retour" }) => {
  const navigate = useNavigate();

  const handleRetour = () => {
    if (to) {
      navigate(to);
    } else {
      navigate(-1);
    }
  };

  return (
    <div className="fixed w-fit left-1/2 -translate-x-1/2 rounded-b-2xl border-b border-blue-200 bg-white z-50 shadow">
      <button
        onClick={handleRetour}
        className="inline-flex whitespace-nowrap items-center gap-2 text-sm font-medium text-blue-600 transition hover:text-blue-900 px-3 py-1 cursor-pointer"
      >
        <ArrowLeft size={18} />
        {label}
      </button>
    </div>
  );
};

export default PageHeaderRetour;
