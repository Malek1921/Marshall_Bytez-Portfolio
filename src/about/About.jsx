import {
  FaGithubSquare,
  FaInstagramSquare,
  FaLinkedin,
  FaEnvelopeSquare,
} from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { Link } from "react-router";

function About() {
  return (
    <>
      <section
        className="hero section"
        style={{
          height: "100vh",
        }}
      >
        <div className="card">
          <h1>Malek</h1>
          <p className="tagline">
            Frontend Developer • React Enthusiast • Building delightful web
            experiences
          </p>

          <div className="hero-actions">
            <Link to="/projects">
              <a className="btn btn-home">View Projects </a>
            </Link>
          </div>

          <div
            className="socials"
            style={{ display: "flex", gap: "12px", justifyContent: "start" }}
          >
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              <FaGithubSquare size={30} title="GitHub" />
            </a>

            <a href="https://instagram.com/" target="_blank" rel="noreferrer">
              <FaInstagramSquare size={30} title="Instagram" />
            </a>

            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
              <FaLinkedin size={30} title="LinkedIn" />
            </a>

            <a href="mailto:someone@example.com">
              <FaEnvelopeSquare size={30} title="Gmail" />
            </a>
          </div>

          <p className="muted" style={{ marginTop: "12px" }}>
            <FaLocationDot size={16} /> Herat, Afghanistan
          </p>
        </div>

        <div className="blob-wrap">
          <div className="blob-bg" />
          <div className="blob-card"></div>
        </div>
      </section>
      <section
        id="about"
        className="section"
        style={{
          height: "100vh",
        }}
      >
        <div className="grid-2">
          <div>
            <h2
              style={{
                margin: "0 0 10px 0",
                fontSize: "22px",
                fontWeight: 800,
              }}
            >
              About Me
            </h2>
            <p className="muted">
              I&apos;m a frontend developer focused on crafting clean,
              accessible, and interactive web apps. I enjoy turning complex
              ideas into simple, beautiful interfaces.
            </p>

            <div className="facts">
              <div className="fact">
                <div className="label">Experience</div>
                <div className="value">2+ years</div>
              </div>
              <div className="fact">
                <div className="label">Projects</div>
                <div className="value">10+</div>
              </div>
              <div className="fact">
                <div className="label">Open Source</div>
                <div className="value">Contributor</div>
              </div>
              <div className="fact">
                <div className="label">Available</div>
                <div className="value">Freelance</div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 style={{ margin: "0 0 6px 0", fontWeight: 700 }}>
              What I love
            </h3>
            <p className="muted">
              Design systems, smooth micro-interactions, performance, and
              delightful UX. I iterate fast and keep things maintainable.
            </p>
            <ul style={{ marginTop: "10px", color: "var(--muted)" }}>
              <li>Building with React + Tailwind</li>
              <li>Animating with Framer Motion</li>
              <li>Designing in Figma</li>
            </ul>
          </div>
        </div>
      </section>

      <section
        id="skills"
        className="section"
        style={{
          height: "100vh",
        }}
      >
        <h2 style={{ fontSize: "22px", fontWeight: 800 }}>Skills & Tools</h2>
        <div className="skills-grid">
          <div className="card">
            <h4 style={{ margin: "0 0 8px 0" }}>Frontend</h4>
            <div>
              <span className="skill-chip">HTML</span>
              <span className="skill-chip">CSS</span>
              <span className="skill-chip">JavaScript</span>
              <span className="skill-chip">TypeScript</span>
              <span className="skill-chip">React</span>
              <span className="skill-chip">Next.js</span>
              <span className="skill-chip">Tailwind</span>
            </div>
          </div>
          <div className="card">
            <h4 style={{ margin: "0 0 8px 0" }}>Backend</h4>
            <div>
              <span className="skill-chip">Node.js</span>
              <span className="skill-chip">Express</span>
              <span className="skill-chip">REST APIs</span>
            </div>
          </div>
          <div className="card">
            <h4 style={{ margin: "0 0 8px 0" }}>Databases</h4>
            <div>
              <span className="skill-chip">Postgres</span>
              <span className="skill-chip">MongoDB</span>
            </div>
          </div>
          <div className="card">
            <h4 style={{ margin: "0 0 8px 0" }}>Tools</h4>
            <div>
              <span className="skill-chip">Git</span>
              <span className="skill-chip">Figma</span>
              <span className="skill-chip">Framer Motion</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
