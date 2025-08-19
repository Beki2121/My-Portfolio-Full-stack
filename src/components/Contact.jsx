import React, { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSent(false);
    try {
      const response = await fetch("https://server.bekitech.com/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (response.ok && result.success) {
        setSent(true);
        setForm({ name: "", email: "", message: "" });
      }
    } catch (err) {
      // Do nothing on error
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="contact section"
      style={{
        background: "linear-gradient(135deg, #e9f0ff 0%, #f8fafd 100%)",
        minHeight: "100vh",
      }}
    >
      <div className="container section-title" data-aos="fade-up">
        <h2>Contact</h2>
        <p>
          I'd love to hear from you! Whether you have a project in mind or are
          interested in hiring me for web development, feel free to get in
          touch. I'm ready to help bring your ideas to life.
        </p>
      </div>
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row gy-4 align-items-stretch">
          <div className="col-lg-5 mb-4 mb-lg-0 d-flex flex-column justify-content-between">
            <div
              className="card shadow-sm border-0 mb-4"
              style={{ borderRadius: 18 }}
            >
              <div className="card-body p-4">
                <h5 className="mb-3">
                  <i className="bi bi-person-lines-fill me-2 text-primary"></i>
                  Contact Info
                </h5>
                <div className="mb-3 d-flex align-items-center">
                  <i className="bi bi-envelope-fill text-primary me-2"></i>
                  <a
                    href="mailto:berekethabtamu2121@gmail.com"
                    className="text-decoration-none text-reset"
                  >
                    berekethabtamu2121@gmail.com
                  </a>
                </div>
                <div className="mb-3 d-flex align-items-center">
                  <i className="bi bi-telephone-fill text-primary me-2"></i>
                  <a
                    href="tel:+251925663434"
                    className="text-decoration-none text-reset"
                  >
                    +251-925663434
                  </a>
                </div>
                <div className="mb-3 d-flex align-items-center">
                  <i className="bi bi-geo-alt-fill text-primary me-2"></i>
                  <span>Addis Ababa, Ethiopia</span>
                </div>
              </div>
            </div>
            <div
              className="card shadow-sm border-0"
              style={{ borderRadius: 18 }}
            >
              <div className="card-body p-0">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d384256.7699136576!2d38.1870731986196!3d8.963386541692412!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85cef5ab402d%3A0x8467b6b037a24d49!2sAddis%20Ababa!5e1!3m2!1sen!2set!4v1750320374498!5m2!1sen!2set"
                  width="100%"
                  height="220"
                  style={{ border: 0, borderRadius: 12 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Addis Ababa Map"
                ></iframe>
              </div>
            </div>
          </div>
          <div className="col-lg-7">
            <div
              className="card shadow-lg border-0"
              style={{ borderRadius: 18 }}
            >
              <div className="card-body p-4">
                <h4 className="mb-4 text-primary">
                  <i className="bi bi-chat-dots me-2"></i>Send a Message
                </h4>
                <form onSubmit={handleSubmit} autoComplete="off">
                  <div className="row gy-4">
                    <div className="col-md-6">
                      <label htmlFor="name-field" className="pb-2">
                        Your Name
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-white">
                          <i className="bi bi-person"></i>
                        </span>
                        <input
                          type="text"
                          name="name"
                          id="name-field"
                          className="form-control"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Enter your name"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="email-field" className="pb-2">
                        Your Email
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-white">
                          <i className="bi bi-envelope"></i>
                        </span>
                        <input
                          type="email"
                          className="form-control"
                          name="email"
                          id="email-field"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="Enter your email"
                        />
                      </div>
                    </div>
                    <div className="col-md-12">
                      <label htmlFor="message-field" className="pb-2">
                        Message
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-white align-items-start">
                          <i className="bi bi-chat-text"></i>
                        </span>
                        <textarea
                          className="form-control"
                          name="message"
                          rows="7"
                          id="message-field"
                          required
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Type your message..."
                        ></textarea>
                      </div>
                    </div>
                    <div className="col-md-12 text-center mt-3">
                      {sent && (
                        <div className="alert alert-success py-2">
                          Your message has been sent. Thank you!
                        </div>
                      )}
                      {loading && (
                        <div className="alert alert-info py-2">Sending...</div>
                      )}
                      <button
                        type="submit"
                        className="btn btn-primary px-5 py-2 rounded-pill shadow-sm"
                        disabled={loading}
                        style={{
                          fontWeight: 600,
                          fontSize: "1.1em",
                          letterSpacing: 1,
                        }}
                      >
                        Send Message <i className="bi bi-send ms-2"></i>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
