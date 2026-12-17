import type { Metadata } from "next";
import { Inter, PT_Sans_Caption } from "next/font/google";
import { CtaSection } from "@/components/sections/cta-section";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import "./globals.css";

const ptSansCaption = PT_Sans_Caption({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Site.Set",
  description: "Venda seus produtos como afiliado em um único lugar",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${ptSansCaption.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <div className="flex flex-1 flex-col">{children}</div>
        <CtaSection />
        <Footer />
      </body>
    </html>
  );
}
