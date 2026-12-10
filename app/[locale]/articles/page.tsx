import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import { articles } from "@/app/data/articles";

type ArticlesPageProps = {
  params: Promise<{
    locale: string;
  }>;
  searchParams: Promise<{
    tag?: string;
  }>;
};

export default async function ArticlesPage({
  params,
  searchParams,
}: ArticlesPageProps) {
  const { locale } = await params;
  const { tag } = await searchParams;

  const prefix = locale === "fr" ? "" : `/${locale}`;

  const labels = {
    fr: {
      home: "Accueil",
      articles: "Articles",
      title: "Articles",
      description:
        "Retours d'expérience, tests de matériel, analyses et réflexions autour de la chasse en Espagne et de son environnement.",
      tagLabel: "Articles correspondant au tag :",
      reading: "de lecture",
      read: "Lire l'article →",
      empty: "Aucun article ne correspond à ce filtre pour le moment.",
    },
    es: {
      home: "Inicio",
      articles: "Artículos",
      title: "Artículos",
      description:
        "Experiencias, pruebas de material, análisis y reflexiones sobre la caza en España y su entorno.",
      tagLabel: "Artículos correspondientes a la etiqueta:",
      reading: "de lectura",
      read: "Leer el artículo →",
      empty: "Por el momento, ningún artículo corresponde a este filtro.",
    },
    en: {
      home: "Home",
      articles: "Articles",
      title: "Articles",
      description:
        "Field experiences, equipment tests, analysis and reflections on hunting in Spain and its environment.",
      tagLabel: "Articles matching the tag:",
      reading: "read",
      read: "Read article →",
      empty: "No articles currently match this filter.",
    },
  };

  const t = labels[locale as keyof typeof labels] ?? labels.fr;

  const filteredArticles = tag
    ? articles.filter((article) => article.tags.includes(tag))
    : articles;

  return (
    <main className="pb-20">
      <section className="mx-auto max-w-7xl px-6 pt-36 pb-12">
        <Breadcrumb
          items={[
            { label: t.home, href: prefix || "/" },
            { label: t.articles },
          ]}
        />

        <h1 className="text-4xl font-bold tracking-tight text-gray-900 lg:text-5xl">
          {t.title}
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">
          {t.description}
        </p>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          {tag && (
            <div className="mb-8">
              <p className="text-sm text-gray-500">{t.tagLabel}</p>

              <h2 className="mt-1 text-2xl font-semibold text-gray-900">
                {tag}
              </h2>
            </div>
          )}

          <div className="grid gap-8 lg:grid-cols-3">
            {filteredArticles.length > 0 ? (
              filteredArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={article.link}
                  className="group h-full"
                >
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-8">
                      <span className="mt-2 text-sm text-gray-500">
                        {article.readingTime} {t.reading}
                      </span>

                      <h2 className="mt-3 text-2xl font-semibold leading-tight text-gray-900">
                        {article.title}
                      </h2>

                      <p className="mt-4 line-clamp-3 text-base leading-7 text-gray-600">
                        {article.description}
                      </p>

                      <span className="mt-auto pt-8 font-semibold text-green-700">
                        {t.read}
                      </span>
                    </div>
                  </article>
                </Link>
              ))
            ) : (
              <div className="col-span-full py-16 text-center">
                <p className="text-lg text-gray-600">{t.empty}</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
