import React, { useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Resume from "./components/Resume";
import Skills from "./components/Skills";
import Projects from "./Components/Projects.jsx";
import Certifications from "./Components/Certifications.jsx";
import Contact from "./components/Contact";
import Toast from "./components/Toast";
import { useToast } from "./hooks/useToast.js";

function App() {
  const { toast, showToast } = useToast();

  useEffect(() => {
    // Scroll reveal
    const reveals = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            entry.target.querySelectorAll(".prog-bar").forEach((bar) => {
              bar.style.width = bar.dataset.val + "%";
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex min-h-screen bg-[#0f1117] text-[#e8eaf0]">
      <Sidebar showToast={showToast} />
      <div className="flex-1 ml-[280px]" id="main">
        <Navbar />
        <About showToast={showToast} />
        <Resume />
        <Skills />
        <Projects showToast={showToast} />
        <Certifications showToast={showToast} />
        <Contact showToast={showToast} />
        <footer className="text-center py-7 border-t border-white/5 bg-[#0f1117] text-xs text-[#7a8099]">
          Crafted with ❤️ by{" "}
          <span className="text-[#F5C842] font-semibold">Khushi Chaudhary</span> ·
           AI ML Engineer
        </footer>
      </div>
      <Toast message={toast.message} show={toast.show} />
    </div>
  );
}

export default App;
