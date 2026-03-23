import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: {
    default: "AcademiaPro — Publication des résultats universitaires",
    template: "%s | AcademiaPro",
  },
  description:
    "Plateforme SaaS de publication des résultats d'examens universitaires. Numérisez vos PV de délibération, notifiez vos étudiants et gérez vos sessions en ligne.",
  keywords: ["résultats universitaires", "PV délibération", "Afrique", "université", "notes"],
  authors: [{ name: "AcademiaPro" }],
  creator: "AcademiaPro",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: "AcademiaPro",
    title: "AcademiaPro — Publication des résultats universitaires",
    description: "Numérisez vos PV de délibération et publiez vos résultats en ligne.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster
            position="top-right"
            richColors
            closeButton
            toastOptions={{
              style: {
                fontFamily: "var(--font-sans)",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
