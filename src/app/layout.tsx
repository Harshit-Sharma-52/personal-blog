import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { DM_Sans, Fira_Code } from "next/font/google";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
});

export const metadata: Metadata = {
  title: "Personal Blog",
  description: "A modern personal blog built with Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${dmSans.variable} ${firaCode.variable}`}
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
            <div className="mx-auto min-h-screen max-w-[800px] border-x border-[var(--border)] bg-[var(--background)]">
              <Header />
              <main className="px-5 py-6 sm:px-6 sm:py-8">{children}</main>
              <Footer />
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}