import "./globals.css";
import MainLayout from "../components/layout/MainLayout";
import { Sora } from "next/font/google";
import ThemeProvider from "../components/providers/ThemeProviders";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={sora.variable}>
      <body className="antialiased">
        <ThemeProvider>
          <MainLayout>{children}</MainLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}
