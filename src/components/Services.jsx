import React from 'react';
import { FaLaptopCode, FaServer, FaPalette, FaPlug, FaDatabase, FaCloudUploadAlt } from 'react-icons/fa';
import { SiMongodb, SiMysql, SiReact, SiNodedotjs, SiVercel, SiNetlify } from 'react-icons/si';

const services = [
  {
    title: 'Custom Website Development',
    icon: <FaLaptopCode color="#0d6efd" size={38} />,
    description: "Build fully responsive and user-friendly websites tailored to clients' business needs using modern front-end and back-end technologies.",
  },
  {
    title: 'Full-Stack Web Applications',
    icon: <FaServer color="#6610f2" size={38} />,
    description: 'Develop dynamic web applications with integrated databases, authentication systems, and interactive features using technologies like React, Node.js, Express, and MySQL.',
  },
  {
    title: 'UI/UX Design Implementation',
    icon: <FaPalette color="#fd7e14" size={38} />,
    description: 'Turn design mockups into clean, optimized front-end code with a focus on usability, accessibility, and performance.',
  },
  {
    title: 'API Development & Integration',
    icon: <FaPlug color="#20c997" size={38} />,
    description: 'Create secure and scalable RESTful APIs and integrate third-party APIs (e.g., payment gateways, chatbots, social logins) to extend app functionality.',
  },
  {
    title: 'Database Design & Management',
    icon: <FaDatabase color="#ffc107" size={38} />,
    description: 'Design efficient relational or NoSQL databases, manage data flow, and ensure reliable data storage and retrieval for applications.',
  },
  {
    title: 'Website Maintenance & Deployment',
    icon: <FaCloudUploadAlt color="#0dcaf0" size={38} />,
    description: 'Offer ongoing support, bug fixing, version updates, and deploy websites to platforms like Vercel, Netlify, or cloud servers such as AWS or DigitalOcean.',
  },
];

const Services = () => (
  <section id="services" className="services section">
    <div className="container section-title" data-aos="fade-up">
      <h2>Services</h2>
      <p>I'm a full-stack web developer providing complete web solutions—from responsive design and dynamic applications to secure backend systems and smooth deployment. My focus is on building fast, user-friendly, and scalable digital experiences.</p>
    </div>
    <div className="container">
      <div className="row gy-4">
        {services.map((service, idx) => (
          <div className="col-lg-4 col-md-6 service-item d-flex" data-aos="fade-up" data-aos-delay={100 * (idx + 1)} key={service.title}>
            <div className="icon flex-shrink-0 d-flex align-items-center justify-content-center me-3" style={{width: 60, height: 60, borderRadius: 16, background: 'rgba(13,110,253,0.08)'}}>
              {service.icon}
            </div>
            <div>
              <h4 className="title mb-2" style={{fontWeight: 600}}>{service.title}</h4>
              <p className="description mb-0" style={{color: '#444'}}>{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services; 