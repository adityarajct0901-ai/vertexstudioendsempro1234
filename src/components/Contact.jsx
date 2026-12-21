import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section section--muted">
      <div className="container">
        <div className="section-header">
          <h2>Get in Touch</h2>
          <p>Have a project in mind? Send us a message and we will reply shortly.</p>
        </div>
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-item">
              <strong>Studio Address</strong>
              <span>Sector 62, Noida, Uttar Pradesh</span>
            </div>
            <div className="contact-item">
              <strong>Email</strong>
              <span>hello@korastudio.in</span>
            </div>
            <div className="contact-item">
              <strong>Phone</strong>
              <span>+91 98765 43210</span>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Your Email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <textarea
              rows="4"
              placeholder="Tell us about your project..."
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <button type="submit" className="btn btn--primary">
              Send Message
            </button>
            {submitted && (
              <p className="form-status">Thanks! Your message has been sent.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}