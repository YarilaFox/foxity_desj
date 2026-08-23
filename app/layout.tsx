import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Foxity — каталог Discord серверов и ботов",
  description: "Найдите идеальный Discord-сервер или бота для своего сообщества.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
