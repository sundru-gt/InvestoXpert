import { Poppins, Inter, Manrope } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "500", "700"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = {
  title: "InvestoXpert | India's #1 Real Estate Advisory Partner",
  description:
    "Discover verified residential and commercial real estate across Gurgaon, Noida, Pune, Mumbai, Bangalore, Hyderabad, Kolkata, and Dubai with InvestoXpert.",
  keywords: [
    "InvestoXpert",
    "real estate advisory India",
    "luxury apartments Gurgaon",
    "Noida property investment",
    "residential projects India",
  ],
  openGraph: {
    title: "InvestoXpert | India's #1 Real Estate Advisory Partner",
    description:
      "Trusted by 10,000+ property buyers. Unbiased, research-led real estate advisory across India.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
