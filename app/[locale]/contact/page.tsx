import SectionTitle from "@/app/components/ui/SectionTitle";

type ContactPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;

  const labels = {
    fr: {
      title: "Contact",
      description:
        "Une question, une suggestion ou une envie de collaborer avec Cazador Belga ? Écrivez-moi.",
      email: "Email",
      emailText:
        "Une question sur la chasse en Espagne, une remarque sur un guide ou simplement envie d'échanger ?",
      instagram: "Instagram",
      instagramText:
        "Retrouvez Cazador Belga sur Instagram pour suivre les sorties, les expériences de terrain et les prochaines publications.",
      collaborations: "Collaborations",
      project: "Un projet ou une collaboration ?",
      projectText:
        "Cazador Belga a vocation à développer des collaborations avec des marques, des acteurs de la chasse et des professionnels qui partagent une même vision de la chasse et du respect de la nature.",
      contact: "Me contacter",
    },
    es: {
      title: "Contacto",
      description:
        "¿Una pregunta, una sugerencia o ganas de colaborar con Cazador Belga? Escríbeme.",
      email: "Email",
      emailText:
        "¿Una pregunta sobre la caza en España, un comentario sobre una guía o simplemente quieres charlar?",
      instagram: "Instagram",
      instagramText:
        "Sigue a Cazador Belga en Instagram para descubrir las salidas, las experiencias sobre el terreno y las próximas publicaciones.",
      collaborations: "Colaboraciones",
      project: "¿Un proyecto o una colaboración?",
      projectText:
        "Cazador Belga tiene como objetivo desarrollar colaboraciones con marcas, actores del mundo de la caza y profesionales que comparten una misma visión de la caza y del respeto por la naturaleza.",
      contact: "Contactarme",
    },
    en: {
      title: "Contact",
      description:
        "A question, a suggestion or interested in collaborating with Cazador Belga? Get in touch.",
      email: "Email",
      emailText:
        "A question about hunting in Spain, a comment about a guide or simply want to get in touch?",
      instagram: "Instagram",
      instagramText:
        "Follow Cazador Belga on Instagram to keep up with outings, field experiences and upcoming publications.",
      collaborations: "Collaborations",
      project: "A project or collaboration?",
      projectText:
        "Cazador Belga aims to develop collaborations with brands, hunting organisations and professionals who share the same vision of hunting and respect for nature.",
      contact: "Contact me",
    },
  };

  const t = labels[locale as keyof typeof labels] ?? labels.fr;

  return (
    <main className="bg-gray-50 px-6 pb-24 pt-50">
      <div className="mx-auto max-w-5xl">
        <SectionTitle title={t.title} description={t.description} />

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
            <div className="mb-6 h-1 w-12 rounded-full bg-green-700" />

            <h2 className="text-2xl font-semibold text-gray-900">{t.email}</h2>

            <p className="mt-4 leading-7 text-gray-600">{t.emailText}</p>

            <a
              href="mailto:contact.cazadorbelga@gmail.com"
              className="mt-6 inline-block font-medium text-green-700 transition hover:text-green-900"
            >
              contact.cazadorbelga@gmail.com
            </a>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
            <div className="mb-6 h-1 w-12 rounded-full bg-green-700" />

            <h2 className="text-2xl font-semibold text-gray-900">
              {t.instagram}
            </h2>

            <p className="mt-4 leading-7 text-gray-600">{t.instagramText}</p>

            <a
              href="https://instagram.com/cazador.belga"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block font-medium text-green-700 transition hover:text-green-900"
            >
              @cazador.belga
            </a>
          </div>
        </div>

        <div className="mt-6 rounded-3xl bg-green-50 p-8 ring-1 ring-green-100 md:p-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-green-800">
              {t.collaborations}
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900">
              {t.project}
            </h2>

            <p className="mt-4 text-lg leading-8 text-gray-700">
              {t.projectText}
            </p>

            <a
              href="mailto:contact.cazadorbelga@gmail.com"
              className="mt-7 inline-flex rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-700"
            >
              {t.contact}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
