import { useState } from "react";
import { usePageTitle } from "../../context/PageTitleContext.jsx";
import { IS_DEMO } from "../../config.js";
import DemoInfoModal from "../ui/DemoInfoModal.jsx";
import { Menu } from "lucide-react";

export default function Topbar({ onMenuClick }) {
  const { title } = usePageTitle();
  const [showDemoModal, setShowDemoModal] = useState(false);

  return (
    <>
      <header className="relative flex min-h-[72px] items-center border-b border-blue-200 bg-blue-950 md:bg-white px-4 md:px-8 text-blue-300 md:text-blue-900">
        <div className="flex flex-1 min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="cursor-pointer rounded-lg p-2 hover:bg-blue-100 md:hidden"
            aria-label="Ouvrir le menu"
          >
            <Menu size={22} />
          </button>

          <h2 className="truncate text-xl font-semibold md:text-2xl">
            {title || "Administration"}
          </h2>
        </div>

        {IS_DEMO && (
          <button
            type="button"
            onClick={() => setShowDemoModal(true)}
            className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold tracking-wider text-blue-700 border border-blue-300 hover:bg-blue-200 transition-colors cursor-pointer"
            title="Informations sur le mode démonstration"
          >
            MODE DÉMO
          </button>
        )}
      </header>

      {/* MODAL MODE DEMO */}
      <DemoInfoModal
        open={showDemoModal}
        onClose={() => setShowDemoModal(false)}
      />
    </>
  );
}
