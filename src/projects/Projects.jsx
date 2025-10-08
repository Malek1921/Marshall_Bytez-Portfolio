function Projects() {
  return (
    <section id="projects" className="section">
      <h2 style={{ fontSize: "22px", fontWeight: 800 }}>Selected Projects</h2>
      <div className="projects">
        <article className="project">
          <img
            className="project-img"
            src="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop"
            alt="Library UI"
          />
          <div className="project-body">
            <h3 style={{ margin: 0 }}>Library Management System</h3>
            <p
              className="muted"
              style={{ margin: "6px 0 0 0", fontSize: "14px" }}
            >
              Borrow/return flow, availability tracking, member management.
            </p>
            <div className="project-tech">
              <span className="skill-chip">React</span>
              <span className="skill-chip">Node</span>
              <span className="skill-chip">Postgres</span>
            </div>
            <div style={{ marginTop: "12px", display: "flex", gap: "8px" }}>
              <a className="btn btn-ghost" href="#">
                Live <i className="fa-solid fa-arrow-right" />
              </a>
              <a className="btn btn-ghost" href="#">
                Code
              </a>
            </div>
          </div>
        </article>

        <article className="project">
          <img
            className="project-img"
            src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200&auto=format&fit=crop"
            alt="Music App"
          />
          <div className="project-body">
            <h3 style={{ margin: 0 }}>Music Playlist App</h3>
            <p
              className="muted"
              style={{ margin: "6px 0 0 0", fontSize: "14px" }}
            >
              Create, share and explore playlists with smooth animations.
            </p>
            <div className="project-tech">
              <span className="skill-chip">React</span>
              <span className="skill-chip">Tailwind</span>
              <span className="skill-chip">Framer Motion</span>
            </div>
            <div style={{ marginTop: "12px", display: "flex", gap: "8px" }}>
              <a className="btn btn-ghost" href="#">
                Live <i className="fa-solid fa-arrow-right" />
              </a>
              <a className="btn btn-ghost" href="#">
                Code
              </a>
            </div>
          </div>
        </article>

        <article className="project">
          <img
            className="project-img"
            src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1200&auto=format&fit=crop"
            alt="Ecommerce"
          />
          <div className="project-body">
            <h3 style={{ margin: 0 }}>E-Commerce Storefront</h3>
            <p
              className="muted"
              style={{ margin: "6px 0 0 0", fontSize: "14px" }}
            >
              Cart, filters, and checkout UI with a clean component system.
            </p>
            <div className="project-tech">
              <span className="skill-chip">Next.js</span>
              <span className="skill-chip">Stripe</span>
              <span className="skill-chip">Prisma</span>
            </div>
            <div style={{ marginTop: "12px", display: "flex", gap: "8px" }}>
              <a className="btn btn-ghost" href="#">
                Live <i className="fa-solid fa-arrow-right" />
              </a>
              <a className="btn btn-ghost" href="#">
                Code
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Projects;
