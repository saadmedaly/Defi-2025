import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Le Village Numérique Résistant — NIRD",
  description:
    "Un diagnostic, un plan de transition et un espace de contribution pour aider votre établissement à adopter la démarche NIRD (Numérique Inclusif, Responsable et Durable).",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:rounded focus:bg-emerald-600 focus:px-4 focus:py-2 focus:text-white"
        >
          Aller au contenu principal
        </a>
        <header className="border-b border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
          <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
            <Link href="/" className="text-lg font-bold text-emerald-700 dark:text-emerald-400">
              🏡 Village Numérique Résistant
            </Link>
            <div className="flex flex-wrap gap-4 text-sm font-medium">
              <Link href="/diagnostic" className="hover:underline">
                Diagnostic
              </Link>
              <Link href="/plan" className="hover:underline">
                Plan de transition
              </Link>
              <Link href="/contribuer" className="hover:underline">
                Contribuer
              </Link>
              <Link href="/a-propos" className="hover:underline">
                À propos
              </Link>
            </div>
          </nav>
        </header>
        <main id="contenu" className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
          {children}
        </main>
        <footer className="border-t border-stone-200 px-4 py-6 text-center text-sm text-stone-500 dark:border-stone-800 dark:text-stone-400">
          Projet réalisé dans le cadre de la Nuit de l&apos;Info — sous licence libre MIT. Voir{" "}
          <a className="underline" href="https://nird.forge.apps.education.fr/" target="_blank" rel="noreferrer">
            nird.forge.apps.education.fr
          </a>
          .
        </footer>
      </body>
    </html>
  );
}
