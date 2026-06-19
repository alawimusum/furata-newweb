import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "مصنع مياه فراتا | نقاء يروي حياتك",
  description: "مصنع فراتا لتعبئة مياه الشرب الصحية والنقية في القطيف. نلتزم بأعلى معايير الجودة والسلامة لتوصيل مياهنا الفاخرة للمنازل والمساجد والشركات بالمنطقة الشرقية.",
  keywords: ["مياه فراتا", "مصنع فراتا", "توصيل مياه القطيف", "مياه المساجد", "مياه العوامية", "كراتين مياه جملة"],
  authors: [{ name: "مصنع مياه فراتا" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        {children}
      </body>
    </html>
  );
}