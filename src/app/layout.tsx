import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MG Odontologia Clínica e Estética | Excelência e Cuidado",
  description: "Cuidando do seu sorriso com excelência, carinho e tecnologia. Na MG Odontologia Clínica e Estética você encontra atendimento humanizado e tratamentos personalizados.",
  keywords: ["Dentista", "Odontologia", "Estética Dental", "Clínica Geral", "Implantes", "Manaus", "Dra. Monique"],
  openGraph: {
    title: "MG Odontologia Clínica e Estética",
    description: "Cuidando do seu sorriso com excelência, carinho e tecnologia.",
    url: "https://mgodonto.com.br",
    siteName: "MG Odontologia",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MG Odontologia Clínica e Estética",
    description: "Cuidando do seu sorriso com excelência, carinho e tecnologia.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${poppins.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
