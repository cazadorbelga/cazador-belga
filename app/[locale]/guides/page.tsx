import FeaturedGuides from "@/app/components/FeaturedGuides";
import Breadcrumb from "@/app/components/Breadcrumb";
import Link from "next/link";

type GuidesPageProps = {
  params: Promise<{
    locale: string;
  }>;
  searchParams: Promise<{
    tag?: string;
  }>;
};

export default async function GuidesPage({
  params,
  searchParams,
}: GuidesPageProps) {
  const { locale } = await params;
  const { tag } = await searchParams;

  const prefix = locale === "fr" ? "" : `/${locale}`;

  const labels = {
    fr: {
      home: "Accueil",
      guides: "Guides",
      title: "Tous nos guides de chasse en Espagne",
      description:
        "Préparez votre chasse en Espagne grâce à nos guides pratiques : permis, réglementation, territoires de chasse, techniques, matériel et conseils issus du terrain.",
      filter: "Filtre",
      clear: "Effacer le filtre",
    },
    es: {
      home: "Inicio",
      guides: "Guías",
      title: "Todas nuestras guías de caza en España",
      description:
        "Prepara tu caza en España con nuestras guías prácticas: licencias, normativa, territorios de caza, técnicas, material y consejos basados en la experiencia sobre el terreno.",
      filter: "Filtro",
      clear: "Borrar filtro",
    },
    en: {
      home: "Home",
      guides: "Guides",
      title: "All our hunting guides in Spain",
      description:
        "Prepare your hunt in Spain with our practical guides: licences, regulations, hunting territories, techniques, equipment and field-based advice.",
      filter: "Filter",
      clear: "Clear filter",
    },
  };

  const t = labels[locale as keyof typeof labels] ?? labels.fr;

  return (
    <main className="pb-20">
      <section className="mx-auto max-w-7xl px-6 pt-36 pb-4">
        <Breadcrumb
          items={[{ label: t.home, href: prefix || "/" }, { label: t.guides }]}
        />

        <h1 className="text-4xl font-bold tracking-tight text-gray-900 lg:text-5xl">
          {t.title}
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">
          {t.description}
        </p>

        {tag && (
          <div className="mt-8 flex items-center gap-3">
            <span className="rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700">
              {t.filter} : {tag}
            </span>

            <Link
              href={`${prefix}/guides`}
              className="text-sm font-medium text-green-700 hover:underline"
            >
              {t.clear}
            </Link>
          </div>
        )}
      </section>

      <FeaturedGuides selectedTag={tag} />
    </main>
  );
}
