import React, { useState, useEffect } from "react";

const navItems = [
  { label: "About", id: "about" },
  { label: "Resume", id: "resume" },
  { label: "Projects", id: "projects" },
  { label: "Certifications", id: "certifications" },
  { label: "Contact", id: "contact" },
];

function Navbar() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      let current = "about";
      navItems.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 100) current = id;
      });
      setActive(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(id);
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#0f111799] backdrop-blur-xl border-b border-white/5
      flex items-center gap-1 px-8 h-[60px]">
      {navItems.map(({ label, id }) => (
        <button
          key={id}
          onClick={() => scrollTo(id)}
          className={`font-['Syne'] font-semibold text-[13px] uppercase tracking-widest px-3.5 py-2
            rounded-md transition-all duration-200 border-none cursor-pointer
            ${active === id
              ? "text-[#F5C842] bg-[#F5C84212]"
              : "text-[#7a8099] hover:text-[#F5C842] hover:bg-[#F5C84212] bg-transparent"
            }`}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}

export default Navbar;
