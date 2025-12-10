"use client";
import React, { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState({
    name: false,
    email: false,
    message: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {
      name: name.trim() === "",
      email: email.trim() === "" || !email.includes("@"),
      message: message.trim() === "",
    };

    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).includes(true);
    if (!hasErrors) {
      alert("Form submitted successfully!");
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-content">
          
          {/* LEFT: INFO */}
          <div className="contact-info">
            <h3>Let's Connect</h3>
            <p>
              I'm always open to discussing new opportunities, creative projects,
              or just having a chat about design and technology.
            </p>

            <div className="contact-item">
              <div className="contact-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <div>
                <h4>Email</h4>
                <p>jennylynbajan942@gmail.com</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <i className="fas fa-phone"></i>
              </div>
              <div>
                <h4>Phone</h4>
                <p>+639543529228</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <div>
                <h4>Location</h4>
                <p>Borja Street, Zone 7</p>
              </div>
            </div>
          </div>

          {/* RIGHT: FORM */}
          <div className="contact-form">
            <form onSubmit={handleSubmit}>

              {/* NAME */}
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  className="form-control"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                {errors.name && (
                  <div className="form-message error">
                    Please enter your name
                  </div>
                )}
              </div>

              {/* EMAIL */}
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  className="form-control"
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {errors.email && (
                  <div className="form-message error">
                    Please enter a valid email address
                  </div>
                )}
              </div>

              {/* MESSAGE */}
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  className="form-control"
                  placeholder="Your Message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                ></textarea>

                {errors.message && (
                  <div className="form-message error">
                    Please enter your message
                  </div>
                )}
              </div>

              <button type="submit" className="btn">
                Send Message
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
