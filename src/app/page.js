import Head from "next/head";
import AboutAreaOne from "@/components/AboutAreaOne";
import BannerFive from "@/components/BannerFive";
import CaseStudyAreaOne from "@/components/CaseStudyAreaOne";
import Partner from "@/components/Partner";
import ProjectAreaOne from "@/components/ProjectAreaOne";
import ServiceAreaFour from "@/components/ServiceAreaFour";
import WorkingProcessSection from "@/components/WorkingProcessSection";

export const metadata = {
  title: "Home || Softzen IT",
  description:
    "Green Wings Smart IT Solutions and Technology Services empowering businesses with digital transformation.",
};

const HomePage = () => {
  return (
    <>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
        <meta property="og:title" content={metadata.title} />
        <meta property="og:description" content={metadata.description} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      <main>
        {/* Banner Section */}
        <BannerFive />

        {/* Service Section */}
        <ServiceAreaFour />

        {/* Case Study Section */}
        <CaseStudyAreaOne />

        {/* Partners Section */}
        <Partner />

        {/* Projects Section */}
        <ProjectAreaOne />

        {/* Working Process Section */}
        <WorkingProcessSection />

        {/* About Section */}
        <AboutAreaOne />
      </main>
    </>
  );
};

export default HomePage;
