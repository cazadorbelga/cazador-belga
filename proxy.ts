import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Ressources techniques et fichiers statiques
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // Pages déjà localisées : on traduit uniquement les slugs
  if (pathname.startsWith("/es/")) {
    const url = request.nextUrl.clone();

    const localizedPath = pathname
      .replace(/^\/es\/sobre-mi$/, "/a-propos")
      .replace(/^\/es\/articulos$/, "/articles")
      .replace(/^\/es\/contacto$/, "/contact")
      .replace(/^\/es\/guias$/, "/guides");

    url.pathname = `/es${localizedPath}`;

    return NextResponse.rewrite(url);
  }

  if (pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();

    const localizedPath = pathname
      .replace(/^\/en\/about$/, "/a-propos")
      .replace(/^\/en\/articles$/, "/articles")
      .replace(/^\/en\/contact$/, "/contact")
      .replace(/^\/en\/guides$/, "/guides");

    url.pathname = `/en${localizedPath}`;

    return NextResponse.rewrite(url);
  }

  // Racines des langues
  if (pathname === "/es" || pathname === "/en") {
    return NextResponse.next();
  }

  // Français : pas de préfixe visible.
  // On utilise /fr en interne.
  const url = request.nextUrl.clone();
  url.pathname = `/fr${pathname === "/" ? "" : pathname}`;

  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
