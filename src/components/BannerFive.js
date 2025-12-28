"use client";
import Link from "next/link";
import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";
import ModalVideo from "react-modal-video";
import Head from "next/head";

const BannerFive = () => {
  const [isOpen, setOpen] = useState(false);

  return (
    <>
      {/* SEO Meta Tags */}
      <Head>
        <title>Green Wings Smart IT | SoftZen IT</title>
        <meta
          name="description"
          content="SoftZen IT designs innovative IT solutions that help businesses grow and succeed in the digital era. Explore our services and see how we work."
        />
        <meta property="og:title" content="Green Wings Smart IT | SoftZen IT" />
        <meta
          property="og:description"
          content="SoftZen IT designs innovative IT solutions that help businesses grow and succeed in the digital era."
        />
        <meta property="og:image" content="/assets/img/images/banner.png" />
        <meta property="og:type" content="website" />
      </Head>

      {/* ================== BannerFive Start ==================*/}

      <section
        className="banner-area bg-relative banner-area-2 pb-0 bg-cover"
        style={{ backgroundImage: 'url("/assets/img/banner-5/5.png")' }}
        aria-label="Green Wings Smart IT Banner"
      >
        <div className="container">
          <div className="row">
            {/* Left Content */}
            <div className="col-lg-6 pb-xl-5 align-self-center">
              <div className="banner-inner pe-xl-4 pb-5">
                <h6
                  className="bg-base-2 text-white subtitle"
                  data-aos="fade-right"
                  data-aos-delay="100"
                  data-aos-duration="1500"
                >
                  Designing for the future
                </h6>
                <h1
                  className="title text-white"
                  data-aos="fade-right"
                  data-aos-delay="250"
                  data-aos-duration="1500"
                >
                  Green Wings Smart IT
                </h1>
                <p
                  className="text-white mb-4"
                  data-aos="fade-right"
                  data-aos-delay="350"
                  data-aos-duration="1500"
                >
                  At SoftZen IT, we design cutting-edge solutions that empower
                  businesses to grow, scale, and succeed in the digital era.
                </p>

                <Link
                  className="btn btn-border-base-2 hidden"
                  data-aos="fade-right"
                  data-aos-delay="450"
                  data-aos-duration="1500"
                  href="/about"
                >
                  Discover More <FaPlus />
                </Link>

                <div
                  className="d-inline-block align-self-center mt-4 mt-md-0"
                  data-aos="fade-right"
                  data-aos-delay="350"
                  data-aos-duration="1500"
                >
                  <Link
                    href="#"
                    onClick={() => setOpen(true)}
                    className="video-play-btn-hover"
                    aria-label="Watch how we work video"
                  >
                    <img src="/assets/img/video.svg" alt="Play Video Icon" />
                    <h6 className="d-inline-block text-white">how we work</h6>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Images */}
            <div className="col-lg-6 col-md-9 align-self-end">
              <div className="banner-thumb-2 mt-4 mt-lg-0">
                <div className="main-img-wrap">
                  <img
                    className="banner-animate-img banner-animate-img-1 left_image_bounce"
                    src="/assets/img/banner-5/4.png"
                    alt="Decorative Animated Image 1"
                  />
                  <img
                    className="banner-animate-img banner-animate-img-3 top_image_bounce"
                    src="/assets/img/banner-5/3.png"
                    alt="Decorative Animated Image 2"
                  />
                  <div>
                    <img
                      className="main-img"
                      src="/assets/img/images/banner.png"
                      alt="Green Wings Smart IT Main Banner"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================== BannerFive End ==================*/}
      <ModalVideo
        channel="youtube"
        autoplay
        isOpen={isOpen}
        videoId="Ko7CXTDMhT0"
        onClose={() => setOpen(false)}
      />

      {/* Structured Data (Optional) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "SoftZen IT",
            url: "https://softzenit.com",
            logo: "https://softzenit.com/assets/img/images/banner.png",
            sameAs: [
              "https://www.facebook.com/",
              "https://twitter.com/",
              "https://www.linkedin.com/",
            ],
          }),
        }}
      />
    </>
  );
};

export default BannerFive;
