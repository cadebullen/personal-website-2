import React from "react";
import "./Contact.css";

function Contact() {
  const contactInfo = [
    {
      title: "Email",
      detail: "cadeblewis@gmail.com",
      link: "mailto:your.cadeblewis@gmail.com",
      icon: "📧",
    },
    {
      title: "Phone",
      detail: "+1 (848) 468-1786",
      link: "tel:+18484681786",
      icon: "📱",
    },
    {
      title: "Location",
      detail: "Edison, NJ",
      link: null,
      icon: "📍",
    },
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-info">
          <h3 className="info-title">Contact Information</h3>
          {contactInfo.map((info, index) => (
            <div key={index} className="contact-card">
              <span className="contact-icon">{info.icon}</span>
              {info.link ? (
                <span>
                  <strong>{info.title}:</strong>{" "}
                  <a href={info.link} className="contact-value">
                    {info.detail}
                  </a>
                </span>
              ) : (
                <span>
                  <strong>{info.title}:</strong>{" "}
                  <span className="contact-value">{info.detail}</span>
                </span>
              )}
            </div>
          ))}

          <div className="social-media">
            <h4 className="social-title">Find Me Here!</h4>
            <div className="social-links">
              <a
                href="http://www.github.com/cadebullen"
                className="social-link github"
              >
                <span className="social-icon">🐙</span> GitHub
              </a>
              <a
                href="http://www.linkedin.com/in/cadebullen"
                className="social-link linkedin"
              >
                <span className="social-icon">💼</span> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
