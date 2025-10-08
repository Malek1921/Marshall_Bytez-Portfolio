function Footer() {
  return (
    <footer className="section bg-gray-900 text-gray-300 py-8 mt-10">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "15px",
        }}
      >
        {/* Social Links */}
        <div style={{ display: "flex", gap: "15px" }}>
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noreferrer"
            className="socials"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noreferrer"
            className="socials"
          >
            LinkedIn
          </a>
          <a href="mailto:youremail@example.com" className="socials">
            Email
          </a>
          <a
            href="https://twitter.com/yourusername"
            target="_blank"
            rel="noreferrer"
            className="socials"
          >
            Twitter
          </a>
        </div>

        {/* Short Bio / Message */}
        <p style={{ textAlign: "center", maxWidth: "500px" }}>
          Passionate Front-End Developer crafting modern, user-friendly web
          experiences with React and Tailwind.
        </p>

        {/* Contact Info */}
        <p className="muted">
          📍 Herat, Afghanistan | 📧 youremail@example.com
        </p>

        {/* Copyright */}
        <div className="muted text-sm">
          © {new Date().getFullYear()} Abdul Malek Rahmani. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
