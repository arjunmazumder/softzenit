// app/services/erp-crm/page.js
import ERPCRM from "./ErpCrm";

// Metadata API for on-page SEO
export const metadata = {
  title: "ERP & CRM Solutions | Softzen IT",
  description:
    "We deliver custom ERP and CRM solutions to streamline your business operations, manage resources, and boost productivity effectively.",
  keywords: [
    "ERP",
    "CRM",
    "ERP Software",
    "CRM Software",
    "Business Management",
    "Custom Solutions",
  ],
  canonical: "https://softzenit.com/services/erp-crm",
  openGraph: {
    title: "ERP & CRM Solutions | Softzen IT",
    description:
      "We deliver custom ERP and CRM solutions to streamline your business operations, manage resources, and boost productivity effectively.",
    url: "https://softzenit.com/services/erp-crm",
    images: [
      {
        url: "https://softzenit.com/assets/img/images/erp-crm-preview.jpg",
        width: 1200,
        height: 630,
        alt: "ERP & CRM Solutions | Softzen IT",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ERP & CRM Solutions | Softzen IT",
    description:
      "We deliver custom ERP and CRM solutions to streamline your business operations, manage resources, and boost productivity effectively.",
    images: ["https://softzenit.com/assets/img/images/erp-crm-preview.jpg"],
  },
};

export default function Page() {
  return <ERPCRM />;
}
