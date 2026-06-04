import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Code & Calories — Veselīgs uzturs datorzinātnieka studentam",
  description:
    "Iepazīsti, kā pareizs uzturs palīdz kodēt labāk. Uztura plāns, produktivitātes dati un padomi CS studentiem.",
  keywords: ["uzturs", "programmēšana", "students", "veselīgs ēdiens", "produktivitāte"],
  authors: [{ name: "Anastasija Anciģina" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="lv" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}