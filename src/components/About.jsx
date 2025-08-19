import React from "react";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaDatabase,
  FaWordpress,
  FaRegComments,
  FaGitAlt,
  FaFigma,
  FaSass,
  FaNpm,
  FaYarn,
  FaVuejs,
  FaAngular,
  FaPython,
  FaJava,
  FaPhp,
  FaLinux,
  FaDocker,
  FaAws,
  FaMobileAlt,
} from "react-icons/fa";
import {
  SiJavascript,
  SiTypescript,
  SiJquery,
  SiExpress,
  SiAdobephotoshop,
  SiMysql,
  SiSocketdotio,
  SiChatbot,
  SiRedux,
  SiMongodb,
  SiPostgresql,
  SiTailwindcss,
  SiVercel,
  SiNetlify,
  SiHeroku,
  SiFirebase,
  SiNextdotjs,
  SiReact,
  SiReactrouter,
  SiReacthookform,
  SiExpo,
} from "react-icons/si";

const skillGroups = [
  {
    title: "Frontend",
    icon: "bi bi-laptop",
    skills: [
      { name: "HTML5", icon: <FaHtml5 color="#e34c26" /> },
      { name: "CSS3", icon: <FaCss3Alt color="#1572b6" /> },
      { name: "Bootstrap", icon: <FaBootstrap color="#7952b3" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss color="#38bdf8" /> },
      { name: "JavaScript", icon: <SiJavascript color="#f7df1e" /> },
      { name: "React", icon: <FaReact color="#61dafb" /> },
      { name: "React Router", icon: <SiReactrouter color="#ca4245" /> },
      { name: "React Hook Form", icon: <SiReacthookform color="#ec5990" /> },
      { name: "jQuery", icon: <SiJquery color="#0769ad" /> },
      { name: "UI/UX Design", icon: <FaFigma color="#a259ff" /> },
      { name: "Photoshop", icon: <SiAdobephotoshop color="#31a8ff" /> },
    ],
  },
  {
    title: "Backend",
    icon: "bi bi-hdd-network",
    skills: [
      { name: "Node.js", icon: <FaNodeJs color="#3c873a" /> },
      { name: "Express.js", icon: <SiExpress color="#000" /> },
      { name: "API Development", icon: <FaRegComments color="#0d6efd" /> },
      { name: "Socket.io", icon: <SiSocketdotio color="#010101" /> },
      { name: "AI-powered Chatbots", icon: <SiChatbot color="#0d6efd" /> },
      { name: "Web Hosting & Deployment", icon: <SiVercel color="#000" /> },
      { name: "Netlify", icon: <SiNetlify color="#00c7b7" /> },
      { name: "Firebase", icon: <SiFirebase color="#ffca28" /> },
    ],
  },
  {
    title: "Database & Tools",
    icon: "bi bi-database",
    skills: [
      { name: "MySQL", icon: <SiMysql color="#00758f" /> },
      { name: "WordPress", icon: <FaWordpress color="#21759b" /> },
      { name: "Git", icon: <FaGitAlt color="#f34f29" /> },
      { name: "NPM", icon: <FaNpm color="#cb3837" /> },
      { name: "Database Design", icon: <FaDatabase color="#0d6efd" /> },
    ],
  },
];

const About = () => (
  <>
    <section
      id="about"
      className="about section"
      style={{
        background: "linear-gradient(120deg, #f0f4ff 0%, #e9f0ff 100%)",
        padding: "60px 0",
      }}
    >
      <div className="container" data-aos="fade-up">
        <div className="row justify-content-center align-items-center">
          <div className="col-lg-10">
            <div
              className="d-flex flex-column flex-md-row align-items-center justify-content-between shadow-lg"
              style={{
                borderRadius: 32,
                background: "rgba(255,255,255,0.98)",
                overflow: "hidden",
                minHeight: 320,
                position: "relative",
              }}
            >
              {/* Profile Image */}
              <div
                className="d-flex flex-column align-items-center justify-content-center p-4"
                style={{
                  background:
                    "linear-gradient(135deg, #0d6efd 60%, #61dafb 100%)",
                  minWidth: 260,
                  minHeight: 320,
                }}
              >
                <div
                  style={{
                    background: "#fff",
                    borderRadius: "50%",
                    padding: 8,
                    boxShadow: "0 4px 24px rgba(13,110,253,0.12)",
                  }}
                >
                  <img
                    src="/assets/img/my-profile-img.jpg"
                    alt="Profile"
                    className="img-fluid rounded-circle"
                    style={{
                      width: 140,
                      height: 140,
                      objectFit: "cover",
                      border: "4px solid #61dafb",
                    }}
                  />
                </div>
                <a
                  href="/assets/Resume/Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-light btn-sm mt-4 px-4 fw-bold shadow-sm"
                  style={{ borderRadius: 20, letterSpacing: 1 }}
                >
                  <i className="bi bi-download me-2"></i>Download Resume
                </a>
              </div>
              {/* Info Content */}
              <div
                className="flex-grow-1 p-4 p-md-5"
                style={{
                  background:
                    "linear-gradient(120deg, #f8fafc 0%, #e9f0ff 100%)",
                }}
              >
                <h1
                  className="fw-bold mb-2"
                  style={{
                    color: "#0d6efd",
                    fontSize: "2.5rem",
                    letterSpacing: 1,
                  }}
                >
                  Bereket Habtamu
                </h1>
                <h4 className="mb-3" style={{ color: "#222", fontWeight: 600 }}>
                  Full-Stack Web Developer &amp; Data Center Engineer
                </h4>
                <div
                  className="mb-3"
                  style={{
                    fontSize: "1.15rem",
                    color: "#444",
                    lineHeight: 1.7,
                  }}
                >
                  <span
                    style={{
                      background: "rgba(13,110,253,0.08)",
                      color: "#0d6efd",
                      borderRadius: 8,
                      padding: "2px 10px",
                      fontWeight: 500,
                      fontSize: "1em",
                    }}
                  >
                    React | Node.js | JavaScript | MySQL | UI/UX
                  </span>
                </div>
                <p
                  className="mb-4"
                  style={{ fontSize: "1.08rem", color: "#333", maxWidth: 600 }}
                >
                  Passionate about building beautiful, scalable, and
                  user-focused web applications. I blend strong technical skills
                  with a love for design, always striving for clean code and
                  seamless user experiences. Open to freelance and remote
                  opportunities worldwide.
                </p>
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <div className="d-flex align-items-center mb-2">
                      <i className="bi bi-envelope-fill text-primary me-2"></i>
                      <a
                        href="mailto:berekethabtamu2121@gmail.com"
                        className="text-decoration-none text-reset"
                      >
                        berekethabtamu2121@gmail.com
                      </a>
                    </div>
                    <div className="d-flex align-items-center mb-2">
                      <i className="bi bi-telephone-fill text-primary me-2"></i>
                      <a
                        href="tel:+251925663434"
                        className="text-decoration-none text-reset"
                      >
                        +251-925663434
                      </a>
                    </div>
                    <div className="d-flex align-items-center mb-2">
                      <i className="bi bi-award-fill text-primary me-2"></i>
                      <span>Freelance: Available</span>
                    </div>
                  </div>
                  <div className="col-12 col-md-6"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section id="skills" className="skills section light-background">
      <div className="container section-title" data-aos="fade-up">
        <h2>Skills</h2>
        <p className="py-3">
          I integrate <strong>AI-powered chatbots</strong> and{" "}
          <strong>live chat features</strong> into web apps using tools like{" "}
          <strong>ChatGPT APIs</strong> and custom{" "}
          <strong>socket-based chat</strong>, creating interactive, real-time
          user experiences.
        </p>
      </div>
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row g-4">
          {skillGroups.map((group) => (
            <div className="col-md-4" key={group.title}>
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body">
                  <h4 className="card-title mb-3">
                    <i className={`${group.icon} me-2`}></i>
                    {group.title}
                  </h4>
                  <ul className="list-unstyled mb-0">
                    {group.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="mb-2 d-flex align-items-center"
                        style={{
                          background: "rgba(240,245,255,0.7)",
                          borderRadius: 8,
                          padding: "6px 10px",
                          marginBottom: 8,
                        }}
                      >
                        <span style={{ fontSize: 22, marginRight: 10 }}>
                          {skill.icon}
                        </span>
                        <span style={{ fontWeight: 500 }}>{skill.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default About;
