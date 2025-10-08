import Header from "./Header";
import { BrowserRouter, Routes, Route } from "react-router";
// import { useEffect } from "react";
// import i18n from "./i18n";
import About from "./about/About";
import Projects from "./projects/Projects";
import Contact from "./contact/Contact";
import Footer from "./Footer";
function App() {
  //   useEffect(() => {
  //     const rtlLangs = ["fa", "ar"];
  //     const handleDir = (lang) => {
  //       const isRtl = rtlLangs.includes(lang);
  //       document.documentElement.dir = isRtl ? "rtl" : "ltr";
  //       document.documentElement.lang = lang;
  //     };

  //     handleDir(i18n.language);
  //     i18n.on("languageChanged", handleDir);

  //     return () => i18n.off("languageChanged", handleDir);
  //   }, []);
  return (
    <BrowserRouter>
      <div className="container">
        <Header />
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />{" "}
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
