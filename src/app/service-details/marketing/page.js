// app/services/digital-marketing/page.js
import DigitalMarketing from "./DigitalMarketing";

export const metadata = {
  title: "Digital Marketing Services | Softzen IT",
  description:
    "Grow your business with result-driven digital marketing services including SEO, social media marketing, paid ads, and conversion-focused strategies.",
  keywords: [
    "Digital Marketing",
    "SEO Services",
    "Social Media Marketing",
    "Google Ads",
    "Online Marketing",
    "Performance Marketing",
  ],
  canonical: "https://softzenit.com/services/digital-marketing",
  openGraph: {
    title: "Digital Marketing Services | Softzen IT",
    description:
      "Grow your business with result-driven digital marketing services including SEO, social media marketing, paid ads, and conversion-focused strategies.",
    url: "https://softzenit.com/services/digital-marketing",
    images: [
      {
        url: "https://softzenit.com/assets/img/images/digital-marketing.jpg",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Services by Softzen IT",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Services | Softzen IT",
    description:
      "Grow your business with result-driven digital marketing services including SEO, social media marketing, paid ads, and conversion-focused strategies.",
    images: ["https://softzenit.com/assets/img/images/digital-marketing.jpg"],
  },
};

export default function Page() {
  return <DigitalMarketing />;
}
