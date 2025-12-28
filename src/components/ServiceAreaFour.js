import Link from "next/link";
import React from "react";
import { FaArrowRight } from "react-icons/fa";
import serviceList from "../scripts/serviceList";
import Head from "next/head";

const ServiceAreaFour = () => {
  return (
    <>
      {/* Optional SEO Meta */}
      <Head>
        <title>Digital Core Services | SoftZen IT</title>
        <meta
          name="description"
          content="Explore SoftZen IT's digital core services including web development, mobile apps, cloud solutions, and more to help your business grow."
        />
        <meta
          property="og:title"
          content="Digital Core Services | SoftZen IT"
        />
        <meta
          property="og:description"
          content="Explore SoftZen IT's digital core services including web development, mobile apps, cloud solutions, and more to help your business grow."
        />
        <meta property="og:type" content="website" />
      </Head>

      {/*=================== service area start ===================*/}
      <section
        className="service-area bg-cover py-10"
        style={{ backgroundImage: 'url("/assets/img/bg/3.png")' }}
        aria-label="SoftZen IT Core Services"
      >
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-6 col-lg-8">
              <div className="section-title text-center">
                <h6 className="sub-title">What We Provide</h6>
                <h2 className="title">
                  Digital <span>Core</span> Services
                </h2>
              </div>
            </div>
          </div>

          <div className="row">
            {serviceList.slice(0, 4).map((service, index) => (
              <div className="col-xl-3 col-md-6" key={index}>
                <article className="single-work-process-inner">
                  <div
                    className="thumb mb-4"
                    style={{ height: "200px", overflow: "hidden" }}
                  >
                    <img
                      className="rounded-lg"
                      src={service.img}
                      alt={service.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                  <div className="details">
                    <h3 className="mb-3">{service.title}</h3>
                    <p className="content mb-3">{service.des}</p>
                    <Link
                      className="read-more-text"
                      href={service.details || "#"}
                      aria-label={`Read more about ${service.title}`}
                    >
                      Read More <FaArrowRight />
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/*=================== service area end ===================*/}
    </>
  );
};

export default ServiceAreaFour;
