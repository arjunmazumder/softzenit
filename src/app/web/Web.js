// app/services/web-development/Web.jsx
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiCheck, FiArrowRight } from "react-icons/fi";
import {
  IoCodeSlash,
  IoLayersOutline,
  IoGlobeOutline,
  IoSettingsOutline,
  IoServerOutline,
  IoCloudUploadOutline,
} from "react-icons/io5";
import { FaCartShopping, FaCodeBranch } from "react-icons/fa6";
import {
  DiReact,
  DiNodejsSmall,
  DiMongodb,
  DiPostgresql,
  DiAws,
  DiDocker,
  DiVisualstudio,
} from "react-icons/di";

// --- Data Definitions ---
const features = [
  "Responsive Web Design",
  "Progressive Web Apps (PWA)",
  "E-commerce Development",
  "Content Management Systems",
  "API Development & Integration",
  "Cloud Hosting & Deployment",
];

const technologies = [
  { name: "React", icon: DiReact },
  { name: "Next.js", icon: FaCodeBranch },
  { name: "Node.js", icon: DiNodejsSmall },
  { name: "TypeScript", icon: DiVisualstudio },
  { name: "MongoDB", icon: DiMongodb },
  { name: "PostgreSQL", icon: DiPostgresql },
  { name: "AWS", icon: DiAws },
  { name: "Docker", icon: DiDocker },
];

const serviceTypes = [
  {
    icon: IoLayersOutline,
    title: "Custom Web Applications",
    description:
      "Tailored web solutions built from scratch to match your unique business requirements and workflows.",
  },
  {
    icon: FaCartShopping,
    title: "E-commerce Solutions",
    description:
      "Full-featured online stores with payment integration, inventory management, and order tracking.",
  },
  {
    icon: IoGlobeOutline,
    title: "Corporate Websites",
    description:
      "Professional business websites that establish your brand presence and credibility online.",
  },
  {
    icon: IoSettingsOutline,
    title: "Web Portals",
    description:
      "Complex portals for customer management, employee collaboration, or partner ecosystems.",
  },
  {
    icon: IoServerOutline,
    title: "Database Design",
    description:
      "Robust database architecture ensuring data integrity, security, and optimal performance.",
  },
  {
    icon: IoCloudUploadOutline,
    title: "Cloud Solutions",
    description:
      "Scalable cloud-based applications with high availability and disaster recovery.",
  },
];

const process = [
  {
    step: "01",
    title: "Discovery & Planning",
    description:
      "We analyze your requirements, define project scope, and create a detailed roadmap.",
  },
  {
    step: "02",
    title: "Design & Prototyping",
    description:
      "Our designers create wireframes and interactive prototypes for your approval.",
  },
  {
    step: "03",
    title: "Development",
    description:
      "Expert developers build your application using modern frameworks and best practices.",
  },
  {
    step: "04",
    title: "Testing & Launch",
    description:
      "Rigorous testing ensures quality before we deploy to production environment.",
  },
];

const Web = () => {
  // --- Brand Color Utilities (SoftZen IT Theme) ---
  const PRIMARY_GRADIENT = "from-[#0073C0] via-[#005fa0] to-[#39B54A]";
  const PRIMARY_BUTTON =
    "from-[#39B54A] to-[#2e933c] hover:from-[#2e933c] hover:to-[#39B54A]";
  const ACCENT_TEXT = "text-[#39B54A]";
  const ICON_BG = "bg-[#0073C0]";

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "sans-serif" }}>
      {/* Hero Section */}
      <section
        className={`relative pt-24 pb-32 bg-gradient-to-br ${PRIMARY_GRADIENT} text-white overflow-hidden`}
      >
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#39B54A]/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6 border border-white/20">
                <IoCodeSlash className={`w-5 h-5 ${ACCENT_TEXT}`} />
                <span className="text-sm font-semibold tracking-wide">
                  SMART IT SOLUTIONS
                </span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-extrabold mb-6 leading-tight">
                Build Powerful
                <span className="block text-[#39B54A]">Web Applications</span>
              </h1>

              <p className="text-xl text-blue-50 mb-8 leading-relaxed opacity-90">
                Transform your ideas into scalable, high-performance web
                applications with our "Green Wings" methodology. We deliver
                efficiency and innovation.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#contact"
                  className={`inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r ${PRIMARY_BUTTON} text-white font-bold rounded-xl transition-all duration-300 shadow-xl hover:scale-105 border-none cursor-pointer`}
                >
                  Start Your Project <FiArrowRight className="w-5 h-5" />
                </a>
                <Link
                  href="/projects/web"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border-2 border-white/30 hover:bg-white/20 transition-all"
                >
                  View Projects
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="relative p-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl">
                <div className="absolute -top-4 -right-4 bg-[#39B54A] p-4 rounded-2xl shadow-lg animate-bounce">
                  <IoCodeSlash className="text-3xl text-white" />
                </div>
                <pre className="text-blue-100 font-mono text-sm leading-relaxed">
                  <code>{`
  {
    "company": "SoftZen IT",
    "service": "Web Development",
    "stack": ["Next.js", "Node.js"],
    "quality": "Smart & Green",
    "status": "Ready to Fly"
  }
                  `}</code>
                </pre>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0073C0] mb-4">
              What We Deliver
            </h2>
            <div className="w-20 h-1.5 bg-[#39B54A] mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-4 p-6 bg-gray-50 rounded-xl border border-gray-100 hover:border-[#39B54A] transition-all shadow-sm"
              >
                <div
                  className={`flex-shrink-0 w-10 h-10 ${ICON_BG} rounded-lg flex items-center justify-center`}
                >
                  <FiCheck className="text-white w-6 h-6" />
                </div>
                <span className="text-lg font-bold text-gray-800">
                  {feature}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Types */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our Web Solutions
          </h2>
          <p className="text-gray-600 text-lg">
            Smart IT solutions for your digital transformation.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceTypes.map((service, index) => (
            <div
              key={index}
              className="group p-8 bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all border-b-4 border-transparent hover:border-[#39B54A]"
            >
              <div
                className={`w-14 h-14 bg-gradient-to-br ${PRIMARY_GRADIENT} rounded-xl flex items-center justify-center mb-6 shadow-lg`}
              >
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#0073C0] mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-16 text-[#0073C0]">
            Technology Stack
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-all"
              >
                <tech.icon className={`text-6xl mb-4 mx-auto ${ACCENT_TEXT}`} />
                <h3 className="text-lg font-extrabold text-gray-900">
                  {tech.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className={`py-20 bg-gradient-to-r ${PRIMARY_GRADIENT} text-white text-center`}
      >
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl lg:text-5xl font-bold mb-8">
            Ready to Build Your Web Application?
          </h2>
          <div className="flex flex-wrap justify-center gap-6">
            <Link
              href="/contact"
              className="bg-white text-[#0073C0] px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all shadow-xl"
            >
              Get Free Consultation
            </Link>
            <Link
              href="/projects/web"
              className="border-2 border-white text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Web;
