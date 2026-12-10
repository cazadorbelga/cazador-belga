import Hero from "@/app/components/Hero";
import FeaturedGuides from "@/app/components/FeaturedGuides";
import WhyUs from "@/app/components/WhyUs";
import AboutSimon from "@/app/components/AboutSimon";

type HomePageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function Home({ params }: HomePageProps) {
  const { locale } = await params;

  return (
    <main className="min-h-screen bg-white">
      <Hero locale={locale} />

      <FeaturedGuides
        locale={locale}
        title={
          locale === "es"
            ? "Nuestras guías imprescindibles"
            : locale === "en"
              ? "Our essential guides"
              : "Nos guides incontournables"
        }
        description={
          locale === "es"
            ? "Empieza por las guías más consultadas por los cazadores que quieren descubrir la caza en España."
            : locale === "en"
              ? "Start with the guides most consulted by hunters looking to discover hunting in Spain."
              : "Commencez par les guides les plus consultés par les chasseurs souhaitant découvrir la chasse en Espagne."
        }
      />

      <WhyUs locale={locale} />

      <AboutSimon locale={locale} />
    </main>
  );
}
