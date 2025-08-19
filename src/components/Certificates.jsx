import React, { useEffect } from "react";

const certificates = [
  {
    image: "/assets/img/certificates/fullstack.jpg",
    title: "Evangadi Full Stack Web Development",
    description: "Certificate of Completion for Full Stack Web Development (MERN) Program from Evangadi.",
  },
  {
    image: "/assets/img/certificates/Udacity-Programming.png",
    title: "Udacity Programming Fundamentals",
    description: "Programming Fundamentals Certificate from Udacity.",
  },
  {
    image: "/assets/img/certificates/Udacity-Android-Programming.png",
    title: "Udacity Android Programming",
    description: "Android Developer Fundamentals Certificate from Udacity.",
  },
  {
    image: "/assets/img/certificates/Huawei-HCIA-Data Center Facility V1.png",
    title: "Huawei HCIA-Data Center Facility V1",
    description: "HCIA-Data Center Facility V1.0 Course Certificate from Huawei.",
  },
  {
    image: "/assets/img/certificates/Huawei-HCIA-Datacom-V1.png",
    title: "Huawei HCIA-Datacom V1",
    description: "HCIA-Datacom V1.0 Course Certificate from Huawei.",
  },
  {
    image: "/assets/img/certificates/CISCO-Networking_Basics.png",
    title: "CISCO Networking Basics",
    description: "Certificate of Course Completion for Networking Basics from Cisco Networking Academy.",
  },
  {
    image: "/assets/img/certificates/CISCO-Computer_Hardware_Basics.png",
    title: "CISCO Computer Hardware Basics",
    description: "Certificate of Course Completion for Computer Hardware Basics from Cisco Networking Academy.",
  },
  {
    image: "/assets/img/certificates/Udacity-Data-Analaysis.png",
    title: "Udacity Data Analysis",
    description: "Data Analysis Fundamentals Certificate from Udacity.",
  },
  {
    image: "/assets/img/certificates/Udemy-Innovetion-Management.png",
    title: "Udemy Innovation Management",
    description: "Executive Diploma in Innovation Management from Udemy.",
  },
];

const Certificates = () => {
  useEffect(() => {
    if (window.Swiper) {
      new window.Swiper(".certificates-swiper", {
        loop: true,
        speed: 700,
        effect: 'slide',
        centeredSlides: false,
        initialSlide: 0,
        autoplay: { delay: 3500, disableOnInteraction: false },
        slidesPerView: 3,
        spaceBetween: 40,
        pagination: {
          el: ".certificates-pagination",
          type: "bullets",
          clickable: true,
        },
        breakpoints: {
          320: { slidesPerView: 1, spaceBetween: 20 },
          768: { slidesPerView: 2, spaceBetween: 30 },
          1200: { slidesPerView: 3, spaceBetween: 40 },
        },
      });
    }
  }, []);

  return (
    <section id="certificates" className="certificates section light-background">
      <div className="container section-title" data-aos="fade-up">
        <h2>Certificates</h2>
        <p>Showcasing my professional certificates. Hover over each to see more details.</p>
      </div>
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="swiper certificates-swiper">
          <div className="swiper-wrapper">
            {certificates.map((cert, idx) => (
              <div className="swiper-slide" key={idx}>
                <div className="certificate-item">
                  <div className="certificate-img-wrapper large">
                    <img src={cert.image} alt={cert.title} className="certificate-img" />
                    <div className="certificate-overlay">
                      <p>{cert.description}</p>
                    </div>
                  </div>
                  <h3 className="certificate-title">{cert.title}</h3>
                </div>
              </div>
            ))}
          </div>
          <div className="certificates-pagination swiper-pagination"></div>
        </div>
      </div>
    </section>
  );
};

export default Certificates; 