import type { Metadata } from "next";
import "@fontsource/plus-jakarta-sans/latin-400.css";
import "@fontsource/plus-jakarta-sans/latin-500.css";
import "@fontsource/plus-jakarta-sans/latin-600.css";
import "@fontsource/plus-jakarta-sans/latin-700.css";
import "@fontsource/plus-jakarta-sans/latin-800.css";
import "./globals.css";
import { ShopShell } from "@/components/shop-shell";
export const metadata: Metadata = {
  title: {
    default: "Store Cabrera | De todo. Para todos.",
    template: "%s | Store Cabrera",
  },
  description:
    "Descubre tecnología, hogar, belleza y más en Store Cabrera. Demo de compra por WhatsApp en Santiago, República Dominicana.",
  robots: { index: false, follow: false },
  icons: { icon: "/assets/logos/favicon.svg" },
  openGraph: {
    title: "Store Cabrera — Dynamic Shopping",
    description:
      "De todo. Para todos. Explora nuestra demo de descubrimientos.",
    locale: "es_DO",
    type: "website",
    images: [
      {
        url: "/assets/logos/primary-source.png",
        width: 1448,
        height: 1086,
        alt: "Online Store Cabrera",
      },
    ],
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-DO">
      <body>
        <ShopShell>{children}</ShopShell>
      </body>
    </html>
  );
}
