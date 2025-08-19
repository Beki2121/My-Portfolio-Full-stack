import React, { useEffect } from 'react';

const projects = [
  {
    title: "Apple_Bootstrap",
    image: "/assets/img/Projects/apple_b.jfif",
    live: "https://apple-clone-bootstrap-blush.vercel.app/",
    github: "https://github.com/Beki2121/Apple_clone_bootstrap",
    description: "A responsive Apple homepage clone using Bootstrap.",
    longDescription:
      "Built with Bootstrap, this project replicates the Apple homepage layout and style, focusing on responsiveness and pixel-perfect design.",
    filter: "filter-books",
  },
  {
    title: "Apple Clone",
    image: "/assets/img/Projects/apple.jpg",
    live: "https://github.com/Beki2121/Apple-website-by-react",
    github: "https://github.com/Beki2121/Apple-website-by-react",
    description: "A pixel-perfect Apple homepage clone built with React.",
    longDescription:
      "This React-based project demonstrates advanced component structure and state management, closely mimicking Apple's UI/UX.",
    filter: "filter-product",
  },
  {
    title: "Netflix Clone",
    image: "/assets/img/Projects/netflix.jpg",
    live: "https://beki2121.github.io/Netflix-Clone/",
    github: "https://github.com/Beki2121/Netflix-Clone",
    description: "A Netflix UI clone with movie browsing features.",
    longDescription:
      "Implements a Netflix-like interface with movie cards, hover effects, and responsive design for a streaming platform feel.",
    filter: "filter-branding",
  },
  {
    title: "Amazon Clone",
    image: "/assets/img/Projects/amazon.jpg",
    live: "https://amazonclone-2025-beki.netlify.app/",
    github: "https://github.com/Beki2121/Amazon-Clone-2025",
    description: "Amazon e-commerce homepage clone with product cards.",
    longDescription:
      "Features product listings, navigation, and a shopping cart UI, inspired by Amazon's homepage.",
    filter: "filter-app",
  },
  {
    title: "Evangadi Forum",
    image: "/assets/img/Projects/evangadi_forum.jpg",
    live: "http://evangadiforum.com/",
    github: "https://github.com/Beki2121/Evangadi-Forum",
    description: "A Q&A platform inspired by Stack Overflow.",
    longDescription:
      "A full-stack web app for questions and answers, with user authentication and real-time chat features.",
    filter: "filter-books",
  },
  {
    title: "Live Chat",
    image: "/assets/img/Projects/chat.jpg",
    live: "http://evangadiforum.com/",
    github: "https://github.com/Beki2121/Evangadi-Forum",
    description: "A real-time chat app with socket.io integration.",
    longDescription:
      "Enables instant messaging between users, using socket.io for real-time communication and notifications.",
    filter: "filter-books",
  },
  {
    title: "EST ICT Solution PLC",
    image: "/assets/img/Projects/est.png",
    live: "https://estictsolutionplc.com/",
    github: "https://github.com/Beki2121/HTML-EST-ICT-SOLUTION-PLC",
    description: "Corporate website for EST ICT Solution PLC.",
    longDescription:
      "A professional business website with service listings, contact forms, and company information.",
    filter: "filter-app",
  },
  {
    title: "YBM Construction Management Consultancy",
    image: "/assets/img/Projects/ybmcmc.png",
    live: "https://ybmcmc.com/",
    github: "https://github.com/beki2121/ybmcmc",
    description: "Business site for YBM Construction Management Consultancy.",
    longDescription:
      "Showcases company projects, team, and contact details for a construction management consultancy.",
    filter: "filter-product",
  },
  {
    title: "NetAPP Network Technology",
    image: "/assets/img/Projects/netap.png",
    live: "https://nnt.et/",
    github: "https://github.com/Beki2121/NetApp-Network-Technology",
    description: "Corporate site for NetAPP Network Technology.",
    longDescription:
      "A modern, responsive site for a network technology company, featuring services and contact info.",
    filter: "filter-branding",
  },
];

const iconBtnStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 40,
  height: 40,
  borderRadius: '50%',
  background: 'rgba(255,255,255,0.95)',
  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  fontSize: 22,
  color: '#222',
  margin: '0 8px',
  transition: 'background 0.2s, color 0.2s',
  border: 'none',
  cursor: 'pointer',
  position: 'relative',
  zIndex: 2,
};

const Portfolio = () => {
  useEffect(() => {
    if (window.GLightbox) {
      window.GLightbox({ selector: '.glightbox' });
    }
  }, []);

  return (
    <section id="portfolio" className="portfolio section dark-blue-bg">
      <div className="container section-title" data-aos="fade-up">
        <h2>Projects</h2>
        <p>Here are some key projects that showcase my full-stack skills, from responsive websites to dynamic apps with AI and real-time features, demonstrating my ability to deliver tailored, high-quality solutions.</p>
      </div>
      <div className="container">
        <div className="isotope-layout" data-default-filter="*" data-layout="masonry" data-sort="original-order">
          <div className="row gy-4 isotope-container" data-aos="fade-up" data-aos-delay="200">
            {projects.map((project) => (
              <div className={`col-lg-4 col-md-6 portfolio-item isotope-item ${project.filter}`} key={project.title}>
                <div className="portfolio-content h-100 position-relative" style={{overflow: 'hidden', borderRadius: 12, boxShadow: '0 2px 16px rgba(0,0,0,0.07)'}}>
                  <a href={project.image} className="glightbox" data-gallery="portfolio-gallery" title={project.title}>
                    <img src={project.image} className="img-fluid w-100" alt={project.title} style={{borderRadius: 12, minHeight: 220, objectFit: 'cover'}} />
                  </a>
                  <div className="portfolio-overlay position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center" style={{background: 'rgba(10, 24, 60, 0.92)', color: '#fff', opacity: 0, transition: 'opacity 0.4s', zIndex: 2, pointerEvents: 'none'}}>
                    <div className="text-center px-3">
                      <h5 className="fw-bold mb-2">{project.title}</h5>
                      <p className="mb-2" style={{fontSize: '1.05em'}}>{project.description}</p>
                      <p className="mb-4" style={{fontSize: '0.95em', opacity: 0.85}}>{project.longDescription}</p>
                    </div>
                    <div className="d-flex justify-content-center align-items-center mt-2" style={{gap: '16px'}}>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="View Code on GitHub"
                        style={iconBtnStyle}
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        aria-label="View Code on GitHub"
                      >
                        <i className="bi bi-github"></i>
                      </a>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Visit Website"
                        style={iconBtnStyle}
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        aria-label="Visit Website"
                      >
                        <i className="bi bi-link-45deg"></i>
                      </a>
                    </div>
                  </div>
                  <div className="portfolio-info p-3" style={{background: '#fff', borderRadius: '0 0 12px 12px', minHeight: 110, zIndex: 1, transition: 'opacity 0.4s'}}>
                    <p className="fw-bold mb-1">{project.title}</p>
                  </div>
                </div>
                <style>{`
                  .portfolio-content:hover .portfolio-overlay {
                    opacity: 1 !important;
                    pointer-events: auto !important;
                  }
                  .portfolio-content:hover .portfolio-info {
                    opacity: 0 !important;
                  }
                  .portfolio-content .portfolio-overlay {
                    pointer-events: none;
                  }
                  .portfolio-content .details-link:hover, .portfolio-content .details-link:focus {
                    background: #0d6efd;
                    color: #fff;
                  }
                `}</style>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio; 