import LanguageRegistry from "@/components/LanguageRegistry";
import Navbar from "@/components/Navbar";
import ThemeRegistry from "@/components/ThemeRegistry";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { cookies } from "next/headers";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Alexander Malpica — Portfolio",
  description:
    "Portfolio of Alexander X. Malpica Pérez, Computer Engineering graduate specializing in Cyber-Physical Systems and Cybersecurity. Based in Puerto Rico.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.ico",
  },
  verification: {
    google: "YYGctS0FHs9VsZKocRpKpla-eCoECyZvmDLenFaaTJg",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const lang = cookieStore.get("lang")?.value === "es" ? "es" : "en";

  return (
    <html lang={lang} suppressHydrationWarning>
      <body>
        <a href="#home" className="skip-link">
          Skip to main content
        </a>
        <AppRouterCacheProvider>
          <ThemeRegistry>
            <LanguageRegistry initialLang={lang}>
              <Navbar />
              {children}
            </LanguageRegistry>
          </ThemeRegistry>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
