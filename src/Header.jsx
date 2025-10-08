import { NavLink } from "react-router";
// import { useTranslation } from "react-i18next";
function Header() {
  //   const { t, i18n } = useTranslation();
  return (
    <nav className="nav">
      <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
        <div className="brand">Malek</div>
        <div className="muted" style={{ fontSize: "13px" }}>
          Frontend Developer
        </div>
      </div>

      {/* <div>
        <h1>{t("welcome")}</h1>
        <button onClick={() => i18n.changeLanguage("fa")}>فارسی</button>
        <button onClick={() => i18n.changeLanguage("en")}>English</button>
      </div> */}
      <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
        <div className="nav-links" role="navigation" aria-label="Main">
          <NavLink to="/" end>
            <span>About</span>
          </NavLink>
          <NavLink to="/projects">
            <span>Projects</span>
          </NavLink>
          <NavLink to="/contact">
            <span>Contact</span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Header;
