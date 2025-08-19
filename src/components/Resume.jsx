import React from "react";
import {
  FaUserGraduate,
  FaBriefcase,
  FaCertificate,
  FaFilePdf,
  FaUniversity,
  FaAward,
  FaLanguage,
  FaBook,
  FaPlane,
  FaAndroid,
  FaCode,
  FaUsers,
} from "react-icons/fa";

const Resume = () => (
  <section
    id="resume"
    className="resume section"
    style={{
      background: "linear-gradient(120deg, #f8fafc 0%, #e9f0ff 100%)",
      padding: "60px 0",
    }}
  >
    <div className="container section-title" data-aos="fade-up">
      <h2>Resume</h2>
    </div>
    <div className="container">
      <div className="row g-4 justify-content-center">
        {/* Left Column: Profile, Education, Languages, Hobbies */}
        <div className="col-lg-5">
          <div
            className="card shadow-sm border-0 mb-4"
            style={{ borderRadius: 20 }}
          >
            <div className="card-body p-4">
              <h4
                className="mb-3 d-flex align-items-center"
                style={{ color: "#0d6efd" }}
              >
                <FaUserGraduate className="me-2" /> Profile
              </h4>
              <p>
                <strong>Full Stack Web Developer</strong> skilled in{" "}
                <strong>React.js</strong>, <strong>Node.js</strong>,{" "}
                <strong>Express</strong>, and <strong>MySQL</strong>.
                Experienced in building <strong>scalable</strong>,{" "}
                <strong>user-centric</strong> web apps and collaborating in{" "}
                <strong>Agile teams</strong>. Holds a{" "}
                <strong>B.Sc. in Electrical and Computer Engineering</strong>{" "}
                with strong <strong>problem-solving</strong> and{" "}
                <strong>analytical</strong> skills. Passionate about merging{" "}
                <strong>engineering</strong> and <strong>coding</strong> to
                deliver impactful digital solutions.
              </p>
              <a
                href="/assets/Resume/Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-100 mb-2 fw-bold"
                style={{ borderRadius: 16 }}
              >
                <FaFilePdf className="me-2" />
                View My Resume
              </a>
              <a
                href="/assets/Resume/Certificate.jpg"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-primary w-100 fw-bold"
                style={{ borderRadius: 16 }}
              >
                <FaCertificate className="me-2" />
                View Certificates
              </a>
            </div>
          </div>
          <div
            className="card shadow-sm border-0 mb-4"
            style={{ borderRadius: 20 }}
          >
            <div className="card-body p-4">
              <h4
                className="mb-3 d-flex align-items-center"
                style={{ color: "#0d6efd" }}
              >
                <FaUniversity className="me-2" /> Education
              </h4>
              <div className="timeline">
                <div className="timeline-item mb-4">
                  <div className="d-flex align-items-center mb-1">
                    <span className="badge bg-primary me-2">2018 - 2022</span>
                    <span className="fw-bold">
                      B.Sc. in Electrical and Computer Engineering
                    </span>
                  </div>
                  <div className="text-muted mb-1">
                    Assosa University, Assosa
                  </div>
                  <div>
                    Graduated with a Cumulative GPA of 3.40/4.00. Program
                    included circuit design, embedded systems, control systems,
                    and software development. Completed practical labs and
                    senior projects involving real-world engineering challenges.
                  </div>
                </div>
                <div className="timeline-item mb-4">
                  <div className="d-flex align-items-center mb-1">
                    <span className="badge bg-info me-2">
                      Dec 2024 - Jun 2025
                    </span>
                    <span className="fw-bold">
                      Full Stack Web Development (MERN) Program
                    </span>
                  </div>
                  <div className="text-muted mb-1">Evangadi INC, Remote</div>
                  <div>
                    Completed a 6-month intensive MERN stack training,
                    developing real-world web applications with Agile practices.
                    Delivered a fully functional platform featuring AI
                    integration, real-time live chat with Socket.IO, user
                    authentication, file upload, and state management. Gained
                    hands-on experience in frontend/backend development, API
                    design, Git workflow, and deployment, graduating with strong
                    project performance and teamwork skills.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Right Column: Experience, Qualities, Certifications */}
        <div className="col-lg-7">
          <div
            className="card shadow-sm border-0 mb-4"
            style={{ borderRadius: 20 }}
          >
            <div className="card-body p-4">
              <h4
                className="mb-3 d-flex align-items-center"
                style={{ color: "#0d6efd" }}
              >
                <FaBriefcase className="me-2" /> Professional Experience
              </h4>
              <div className="timeline">
                <div className="timeline-item mb-4">
                  <div className="d-flex align-items-center mb-1">
                    <span className="badge bg-info me-2">2025 - Present</span>
                    <span className="fw-bold">Web Developer</span>
                  </div>
                  <div className="text-muted mb-1">Addis Ababa, Ethiopia</div>
                  <div>
                    Developed and delivered static and dynamic websites for YBM
                    Construction Management and Consultancy, EST ICT Solution,
                    and NatAPP Network Technology Company. Built a Q&A platform
                    inspired by Stack Overflow, integrated with AI-powered
                    chatbot and live chat features. Cloned globally renowned
                    websites including Apple, Netflix, and Amazon.
                  </div>
                </div>
                <div className="timeline-item mb-4">
                  <div className="d-flex align-items-center mb-1">
                    <span className="badge bg-success me-2">
                      Apr 2022 - Present
                    </span>
                    <span className="fw-bold">
                      Data Center and Network Service Engineer
                    </span>
                  </div>
                  <div className="text-muted mb-1">Addis Ababa</div>
                  <div>
                    I am an experienced Data Center and Network Infrastructure
                    Engineer with two years of hands-on and leadership
                    experience. I started as a technician, then advanced to team
                    leader, project manager, and eventually ICT consultant.
                    Responsible for implementation, deployment, and maintenance
                    of smart data center and network systems for major
                    institutions, ensuring reliable and secure operations across
                    critical infrastructure.
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="card shadow-sm border-0 mb-4"
            style={{ borderRadius: 20 }}
          >
            <div className="card-body p-4">
              <h4
                className="mb-3 d-flex align-items-center"
                style={{ color: "#0d6efd" }}
              >
                <FaAward className="me-2" /> Qualities
              </h4>
              <ul className="list-unstyled">
                <li>
                  <i className="bi bi-lightbulb-fill text-primary me-2"></i>
                  Problem-solving
                </li>
                <li>
                  <i className="bi bi-arrow-repeat text-primary me-2"></i>
                  Adaptability
                </li>
                <li>
                  <i className="bi bi-search text-primary me-2"></i>Attention to
                  Detail
                </li>
                <li>
                  <i className="bi bi-clock-fill text-primary me-2"></i>Time
                  Management
                </li>
                <li>
                  <i className="bi bi-question-circle-fill text-primary me-2"></i>
                  Critical Thinking
                </li>
                <li>
                  <i className="bi bi-people-fill text-primary me-2"></i>
                  Leadership
                </li>
              </ul>
            </div>
          </div>
          <div
            className="card shadow-sm border-0 mb-4"
            style={{ borderRadius: 20 }}
          >
            <div className="card-body p-4">
              <h4
                className="mb-3 d-flex align-items-center"
                style={{ color: "#0d6efd" }}
              >
                <FaCertificate className="me-2" /> Certifications
              </h4>
              <ul className="list-unstyled">
                <li>
                  <i className="bi bi-award-fill text-success me-2"></i>Full
                  Stack Web Development Program (MERN)
                </li>
                <li>
                  <i className="bi bi-phone-fill text-success me-2"></i>Android
                  Developer Fundamentals
                </li>
                <li>
                  <i className="bi bi-code-slash text-success me-2"></i>
                  Programming Fundamentals
                </li>
                <li>
                  <i className="bi bi-globe text-success me-2"></i>HUAWEI
                </li>
                <li>
                  <i className="bi bi-hdd-network text-success me-2"></i>CISCO
                </li>
                <li>
                  <i className="bi bi-mortarboard-fill text-success me-2"></i>
                  UDACITY
                </li>
                <li>
                  <i className="bi bi-mortarboard-fill text-success me-2"></i>
                  UDEMY
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    <style>{`
      .timeline {
        borderLeft: 3px solid #0d6efd;
        marginLeft: 10px;
        paddingLeft: 18px;
      }
      .timeline-item:before {
        content: '';
        display: block;
        position: absolute;
        left: -13px;
        top: 8px;
        width: 12px;
        height: 12px;
        background: #0d6efd;
        border-radius: 50%;
      }
    `}</style>
  </section>
);

export default Resume;
