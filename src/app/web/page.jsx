// app/services/web-development/page.js
import Web from "./Web";

// Metadata API for SEO
export const metadata = {
  title: "Web Development | Softzen IT",
  description:
    "We provide professional web development services including responsive websites, e-commerce platforms, and custom web applications for businesses of all sizes.",
  keywords: [
    "Web Development",
    "Responsive Websites",
    "E-commerce",
    "React",
    "Next.js",
    "Frontend",
    "Backend",
  ],
  canonical: "https://softzenit.com/services/web-development",
  openGraph: {
    title: "Web Development | Softzen IT",
    description:
      "We provide professional web development services including responsive websites, e-commerce platforms, and custom web applications for businesses of all sizes.",
    url: "https://softzenit.com/services/web-development",
    images: [
      {
        url: "https://softzenit.com/assets/img/images/web-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Web Development | Softzen IT",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development | Softzen IT",
    description:
      "We provide professional web development services including responsive websites, e-commerce platforms, and custom web applications for businesses of all sizes.",
    images: ["https://softzenit.com/assets/img/images/web-preview.jpg"],
  },
};

export default function Page() {
  return <Web />;
}
