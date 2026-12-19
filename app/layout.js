import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  title: "Siempre Alcachofa | Productores de Alcachofa",
  description:
    "Descubre los vegetales frescos de Siempre Alcachofa y nuestras especialidades de alcachofa en salmuera, escabeche, aderezo y té con jamaica y chía.",
  keywords: [
    "alcachofa premium",
    "alcachofa en salmuera",
    "alcachofa en escabeche",
    "aderezo de alcachofa",
    "té de alcachofa",
    "vegetales premium",
    "espárrago",
    "rúcula",
    "alta cocina",
    "restaurantes",
    "distribuidores",
    "hoteles",
  ],
  authors: [{ name: "Siempre Alcachofa" }],
  metadataBase: new URL("https://proyecto-alcachofa.vercel.app/"),
  openGraph: {
    title: "Siempre Alcachofa | Alcachofa Premium",
    description: "Calidad excepcional desde el campo hasta la alta cocina.",
    type: "website",
    locale: "es_MX",
    images: [{ url: "/hero-artichoke-field.jpg" }],
  },
  other: {
    "theme-color": "#2E7D32",
  },
  icons: {
    icon: { url: "/favicon.svg", type: "image/svg+xml" },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${poppins.variable} antialiased`}>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
