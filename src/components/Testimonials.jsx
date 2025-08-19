import React, { useEffect } from "react";

const Testimonials = () => {
  useEffect(() => {
    if (window.Swiper) {
      new window.Swiper(".init-swiper", {
        loop: true,
        speed: 600,
        autoplay: { delay: 5000 },
        slidesPerView: "auto",
        pagination: {
          el: ".swiper-pagination",
          type: "bullets",
          clickable: true,
        },
        breakpoints: {
          320: { slidesPerView: 1, spaceBetween: 40 },
          1200: { slidesPerView: 3, spaceBetween: 1 },
        },
      });
    }
  }, []);

  return (
    <section
      id="testimonials"
      className="testimonials section light-background"
    >
      <div className="container section-title" data-aos="fade-up">
        <h2>Testimonials</h2>
        <p>
          Here's what clients and collaborators say about my work, highlighting
          the quality, reliability, and impact of the web solutions I deliver.
        </p>
      </div>
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="swiper init-swiper">
          <div className="swiper-wrapper">
            <div className="swiper-slide">
              <div className="testimonial-item">
                <p>
                  <i className="bi bi-quote quote-icon-left"></i>Bereket habtamu
                  delivered a professional, responsive website that perfectly
                  represents our brand. His attention to detail and timely
                  delivery made the process smooth and successful.
                  <i className="bi bi-quote quote-icon-right"></i>
                </p>
                <h3>Dr. Tadesse</h3>
                <h4>YBM CMC</h4>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="testimonial-item">
                <p>
                  <i className="bi bi-quote quote-icon-left"></i>We were
                  impressed with Bereket habtamu's responsive web design. He
                  handled everything from concept to deployment efficiently and
                  professionally.
                  <i className="bi bi-quote quote-icon-right"></i>
                </p>
                <h3>Mr. Eyuel</h3>
                <h4>EST ICT Solution</h4>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="testimonial-item">
                <p>
                  <i className="bi bi-quote quote-icon-left"></i>Bereket Habtamu
                  built us a smart, modern static website that gives our company
                  a strong digital presence. His technical skills and
                  professionalism are top-notch.
                  <i className="bi bi-quote quote-icon-right"></i>
                </p>
                <h3>Mr. Habib</h3>
                <h4>NetAPP Network Technology</h4>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="testimonial-item">
                <p>
                  <i className="bi bi-quote quote-icon-left"></i>Bereket Habtamu
                  created an impressive Stack Overflow-style platform with AI
                  chatbot and live chat. His work stood out for its
                  functionality, clean code, and real-world value.
                  <i className="bi bi-quote quote-icon-right"></i>
                </p>
                <h3>Tewedi</h3>
                <h4>Evangadi</h4>
              </div>
            </div>
          </div>
          <div className="swiper-pagination"></div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
