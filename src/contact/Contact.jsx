function Contact() {
  return (
    <section id="contact" className="section">
      <h2 style={{ fontSize: "22px", fontWeight: 800 }}>Contact</h2>
      <div className="card" style={{ marginTop: "12px" }}>
        <p className="muted">
          I&apos;m open to new opportunities, collaborations, and freelance
          work. Drop me a line!
        </p>
        <form id="contactForm" style={{ marginTop: "12px" }}>
          <div className="form-row">
            <div>
              <label htmlFor="name">Your name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Jane Doe"
                required
              />
            </div>
            <div>
              <label htmlFor="email">Your email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="hello@example.com"
                required
              />
            </div>
          </div>
          <div>
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows={6}
              placeholder="Tell me about your project"
              required
            />
          </div>

          <div
            style={{
              display: "flex",
              gap: "12px",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: "6px",
            }}
          >
            <div className="note">
              Or email me at
              <a className="no-underline" href="mailto:hello@example.com">
                hello@example.com
              </a>
            </div>
            <button type="submit" className="submit">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
export default Contact;
