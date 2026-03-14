import LanguageRegistry from "@/components/LanguageRegistry";
import Navbar from "@/components/Navbar";
import ThemeRegistry from "@/components/ThemeRegistry";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { cookies } from "next/headers";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const lang = cookieStore.get("lang")?.value === "es" ? "es" : "en";

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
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
