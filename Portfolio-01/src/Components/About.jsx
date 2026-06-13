import React, { useState, useEffect } from "react";

const roles = ["Full Stack Web Developer.",
  "Expert in Machine Learning.",
  "AI Engineer.",
  "Creative Problem Solver.",
  "Technical Leader."];

function About({ showToast }) {
  const [displayed, setDisplayed] = useState("");
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = roles[roleIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplayed(word.slice(0, charIdx + 1));
        if (charIdx + 1 === word.length) {
          setTimeout(() => setDeleting(true), 1800);
        } else {
          setCharIdx((c) => c + 1);
        }
      } else {
        setDisplayed(word.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setRoleIdx((r) => (r + 1) % roles.length);
          setCharIdx(0);
        } else {
          setCharIdx((c) => c - 1);
        }
      }
    }, deleting ? 60 : 100);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, roleIdx]);

  return (
    <section id="about" className="px-12 py-20 min-h-[80vh] flex flex-col justify-center scroll-mt-[60px]">
      <div className="reveal">
        <p className="text-[#F5C842] text-xs font-['Syne'] font-bold uppercase tracking-[0.15em] mb-3">
          👋 Hello, World
        </p>
        <h1 className="font-['Syne'] font-extrabold leading-[1.05] text-5xl mb-3">
          I'm a{" "}
          <span className="text-[#F5C842]">{displayed}</span>
          <span className="inline-block w-[3px] h-[1em] bg-[#F5C842] ml-1 align-bottom animate-blink" />
        </h1>
        <div className="w-12 h-[3px] bg-[#F5C842] rounded-full mt-4 mb-7" />
      </div>

      <div className="reveal max-w-[620px]" style={{ transitionDelay: "0.1s" }}>
        <p className="text-[#b0b8d0] text-base leading-relaxed mb-4">
          Full Stack Web Developer and AI Enthusiast with a strong background in software and web development.
          I specialize in extracting insights from data, building machine learning models, and
          developing intelligent solutions that solve real-world problems.
        </p>
        <p className="text-[#b0b8d0] text-base leading-relaxed">
          My goal is to transform raw data into meaningful insights and smart systems that support
          better decision-making.
        </p>
      </div>

      <div className="reveal flex gap-3 mt-8 flex-wrap" style={{ transitionDelay: "0.2s" }}>
        <button
          onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          className="bg-[#F5C842] text-[#0f1117] font-['Syne'] font-bold px-6 py-2.5 rounded-lg
            flex items-center gap-2 text-sm transition-all hover:-translate-y-0.5
            hover:shadow-[0_6px_20px_#F5C84255] hover:bg-[#ffe066] border-none cursor-pointer"
        >
          Let's Connect →
        </button>
        <button
          onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
          className="bg-transparent border border-white/20 text-[#e8eaf0] font-['Syne'] font-bold
            px-6 py-2.5 rounded-lg text-sm cursor-pointer transition-all
            hover:border-[#F5C842] hover:text-[#F5C842]"
        >
          View Projects
        </button>
      </div>

      {/* Quick stats */}
      <div className="reveal flex gap-8 mt-14 flex-wrap" style={{ transitionDelay: "0.3s" }}>
        {[
          { num: "7+", label: "Projects Done" },
          { num: "2+", label: "Years Learning" },
          { num: "11+", label: "Certifications" },
        ].map(({ num, label }, i) => (
          <React.Fragment key={label}>
            {i > 0 && <div className="w-px bg-white/10" />}
            <div>
              <p className="font-['Syne'] text-4xl font-extrabold text-[#F5C842]">{num}</p>
              <p className="text-[13px] text-[#7a8099]">{label}</p>
            </div>
          </React.Fragment>
        ))}
      </div>

      <style>{`
        @keyframes blink { 50% { opacity: 0; } }
        .animate-blink { animation: blink 0.7s step-end infinite; }
        .reveal { opacity: 0; transform: translateY(24px); transition: all 0.6s cubic-bezier(.4,0,.2,1); }
        .reveal.visible { opacity: 1; transform: translateY(0); }
      `}</style>
    </section>
  );
}

export default About;
