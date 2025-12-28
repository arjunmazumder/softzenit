// app/services/mobile-app-development/page.js
import App from "./App";

// Metadata API for on-page SEO
export const metadata = {
  title: "Mobile App Development | Softzen IT",
  description:
    "Transform your ideas into powerful iOS and Android applications that engage users and drive business growth on mobile platforms.",
  keywords: [
    "Mobile App Development",
    "iOS",
    "Android",
    "Cross-Platform",
    "React Native",
    "Flutter",
  ],
  canonical: "https://softzenit.com/services/mobile-app-development",
  openGraph: {
    title: "Mobile App Development | Softzen IT",
    description:
      "Transform your ideas into powerful iOS and Android applications that engage users and drive business growth on mobile platforms.",
    url: "https://softzenit.com/services/mobile-app-development",
    images: [
      {
        url: "https://softzenit.com/assets/img/images/app1.jpg",
        width: 1200,
        height: 630,
        alt: "Mobile App Development | Softzen IT",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mobile App Development | Softzen IT",
    description:
      "Transform your ideas into powerful iOS and Android applications that engage users and drive business growth on mobile platforms.",
    images: ["https://softzenit.com/assets/img/images/app1.jpg"],
  },
};

export default function Page() {
  return <App />;
}
