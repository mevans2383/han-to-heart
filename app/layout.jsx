import "./globals.css";
import { Inter, Cormorant_Garamond } from "next/font/google";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-serif",
});

export const metadata = {
  title: "Han to Heart | Yoga, Breathwork & Mindfulness",
  description:
    "Yoga, breathwork, and mindfulness with Hannah — specializing in athletes and anyone seeking a more grounded, present way of being.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Han to Heart",
    description:
      "Yoga, breathwork, and mindfulness with Hannah — specializing in athletes and anyone seeking a more grounded, present way of being.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
