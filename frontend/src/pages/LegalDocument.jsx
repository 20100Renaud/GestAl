import PublicHeader from "../components/headers/PublicHeader.jsx";
import Footer from "../components/headers/Footer.jsx";
import {
  FileText,
  ShieldCheck,
  UserCheck,
  LockKeyhole,
  Scale,
  ArrowUp,
  BookOpen,
} from "lucide-react";

const icons = [FileText, UserCheck, ShieldCheck, LockKeyhole, Scale, BookOpen];

function parseArticles(text) {
  const lines = text.split(/\r?\n/);

  const articles = [];
  let current = null;

  lines.forEach((line) => {
    const trimmed = line.trim();

    const match = trimmed.match(/^ARTICLE\s+(\d+)\s*[–-]\s*(.+)$/i);

    if (match) {
      if (current) articles.push(current);

      current = {
        id: `article-${match[1]}`,
        title: `Article ${match[1]} – ${match[2]}`,
        content: [],
      };

      return;
    }

    if (current && trimmed) {
      current.content.push(trimmed);
    }
  });

  if (current) articles.push(current);

  return articles.map((article, index) => ({
    ...article,
    icon: icons[index % icons.length],
  }));
}

function formatContent(content) {
  return content.map((line, index) => {
    const isListItem =
      /^[-•]\s/.test(line) ||
      /^(Les |La |Le |L'|Un |Une |Des |Droit |Création|Gestion|Consultation|Conservation|Authentification|Sécurisation|Facturation|Suivi|Protection|Organisation|Adresse|Nom|Civilité|Numéro|Informations)/i.test(
        line,
      );

    return (
      <p
        key={index}
        className={`text-sm leading-7 text-blue-700 ${
          isListItem ? "pl-3" : ""
        }`}
      >
        {line}
      </p>
    );
  });
}

export default function LegalDocument({ title, description, text }) {
  const sections = parseArticles(text);

  return (
    <main id="top" className="min-h-screen bg-blue-50 text-blue-950">
      <PublicHeader variant="tohome" />

      <section className="border-b border-blue-200 bg-white px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm text-blue-700">
            <FileText size={17} />
            Informations légales
          </div>

          <h1 className="text-3xl font-bold text-blue-950 md:text-4xl">
            {title}
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-7 text-blue-600">
            {description}
          </p>

          <p className="mt-4 text-xs text-blue-400">
            Application GestAL · Version 1.0
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-[450px_1fr]">
        <aside className="h-fit rounded-xl border border-blue-200 bg-white p-5 lg:sticky lg:top-28">
          <h2 className="mb-4 font-semibold text-blue-950">Sommaire</h2>

          <nav className="flex flex-col gap-1">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="rounded-lg px-3 py-1.5 text-xs text-blue-600 transition hover:bg-blue-50 hover:text-blue-950"
              >
                {section.title}
              </a>
            ))}
          </nav>
        </aside>

        <div className="space-y-5">
          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-6 rounded-xl border border-blue-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-lg bg-blue-50 p-3 text-blue-800">
                    <Icon size={22} />
                  </div>

                  <h2 className="text-lg font-semibold text-blue-950">
                    {section.title}
                  </h2>
                </div>

                <div className="space-y-3">
                  {formatContent(section.content)}
                </div>
              </article>
            );
          })}

          <div className="flex justify-end">
            <a
              href="#top"
              className="inline-flex items-center gap-2 text-sm text-blue-600 transition hover:text-blue-950"
            >
              <ArrowUp size={16} />
              Retour en haut
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
