export const locales = ["fr", "es", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fr";

export const localeLabels: Record<Locale, string> = {
  fr: "Français",
  es: "Español",
  en: "English",
};

export const localeFlags: Record<Locale, string> = {
  fr: "/flags/fr.svg",
  es: "/flags/es.svg",
  en: "/flags/en.svg",
};

/**
 * Configuration générale des langues.
 *
 * Le français est la langue source du site.
 * Les autres langues sont des représentations traduites
 * du contenu français.
 */
export const localeConfig: Record<
  Locale,
  {
    htmlLang: string;
    pathPrefix: string;
  }
> = {
  fr: {
    htmlLang: "fr",
    pathPrefix: "",
  },
  es: {
    htmlLang: "es",
    pathPrefix: "/es",
  },
  en: {
    htmlLang: "en",
    pathPrefix: "/en",
  },
};

/**
 * Retourne le préfixe URL d'une langue.
 */
export function getLocalePrefix(locale: Locale): string {
  return localeConfig[locale].pathPrefix;
}

/**
 * Construit une URL localisée à partir d'un chemin français.
 *
 * Exemple :
 * getLocalizedPath("/guides/affut-sanglier", "fr")
 * → "/guides/affut-sanglier"
 *
 * getLocalizedPath("/guides/affut-sanglier", "es")
 * → "/es/guides/affut-sanglier"
 */
export function getLocalizedPath(path: string, locale: Locale): string {
  const prefix = getLocalePrefix(locale);

  if (path === "/") {
    return prefix || "/";
  }

  return `${prefix}${path.startsWith("/") ? path : `/${path}`}`;
}
export const localizedRoutes = {
  fr: {
    guides: "guides",
    articles: "articles",
    contact: "contact",
    about: "a-propos",
  },
  es: {
    guides: "guias",
    articles: "articulos",
    contact: "contacto",
    about: "sobre-mi",
  },
  en: {
    guides: "guides",
    articles: "articles",
    contact: "contact",
    about: "about",
  },
} as const;
