import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { LanguageProvider } from "@/components/layout/language-provider";
import { Navbar } from "@/components/layout/navbar";
import { profileIdentity } from "@/data/profile";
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
    title: `${profileIdentity.fullName} (${profileIdentity.nickname}) — Personal Portfolio`,
    description:
    `Personal portfolio of ${profileIdentity.fullName}, an ${profileIdentity.professionalHeadline.toLowerCase()} from ${profileIdentity.location}.`,
    icons: {
      icon: "/icon.svg",
    },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => {
              try {
                const stored = localStorage.getItem("tica-theme");
                const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
                const theme = stored === "light" || stored === "dark"
                  ? stored
                  : systemDark ? "dark" : "light";
                document.documentElement.dataset.theme = theme;
                document.documentElement.style.colorScheme = theme;
              } catch {}
            })();`,
          }}
        />
          <LanguageProvider>
            <ThemeProvider>
              <Navbar />
              {children}
            </ThemeProvider>
          </LanguageProvider>
      </body>
    </html>
  );
}
