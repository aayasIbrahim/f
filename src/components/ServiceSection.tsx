import React from "react";
import Service from "./ul/Service";

function ServiceSection() {
  const services = [
    {
      imgSrc: "/service/service1.png",
      heading: "Architect your Solution",
      paragraph:
        "Our team addresses your operational, technological, and strategic challenges through an in-depth understanding of your business. We design a strategic roadmap to guide your result-oriented goals.",
    },
    {
      imgSrc: "/service/service2.png",
      heading: "Engineer your Solution",
      paragraph:
        "We promptly put together your nearshore engineering dream team to fulfill your specific requirements. We create the most elegant solution for your difficulties by combining our deep tech expertise, Top 1% Tech Talent, and industry-specific experience.",
    },
    {
      imgSrc: "/service/service3.png",
      heading: "ReEngineer your Business Process",
      paragraph:
       "Bolster by our team, your digital transformation swiftly gains speed and evolves into a digital acceleration.This process places the foundation for a more efficient and strong business that can meet demands at scale."}
  ];

  return (
    <section className="bg-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-8">
          {services.map((service, index) => (
            <div key={index} className="w-full sm:w-[48%] lg:w-[30%]">
              <Service
                imgSrc={service.imgSrc}
                heading={service.heading}
                paragraph={service.paragraph}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServiceSection;
