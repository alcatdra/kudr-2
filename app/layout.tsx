import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KUDRYASHOV PRO LAB | Школа плавания",
  description:
    "Детская школа плавания с современным сервисом, системой прогресса и вниманием к безопасности ребёнка.",
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
