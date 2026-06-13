import React from "react";

const skills = [
  {
    title: "Machine Learning",
    desc: "Building predictive models using Scikit-learn, XGBoost, and Random Forest for real-world classification and regression tasks.",
  },
  {
    title: "SQL & Data Management",
    desc: "Writing complex SQL queries for analytics, data cleaning, and management across relational databases and warehouses.",
  },
  {
    title: "AI Deployment",
    desc: "Deploying production-ready ML models using Streamlit and Flask, from prototype to scalable web application.",
  },
  {
    title: "Full Stack Web Developer",
    desc: "Creating impactful visualizations with ReactJs, Node.JS, MongoDB, to tell compelling websites stories.",
  },
  {
    title: "Java",
    desc: "Build impactful visualizations with Java to  manage backend for more efficiency.",
  },
  {
    title: "Python",
    desc: "Build impactful visualizations with Python to  manage backend for more efficiency and explore many chatbots .",
  },
  {
    title: "C++",
    desc: "Build impactful visualizations with C++ to  manage backend for more efficiency and explore many chatbots .",
  },
  {
    title: "Prompt Engineer",
    desc: "Writes impactful prompts  to  manage AI tools and got satisfied output for more efficiency.",
  },
  {
    title: "AI Engineer",
    desc: "Deploys new projects using updated technologies which are more efficient and accurate for the users.",
  },
];

function Skills() {
  return (
    <section id="skills" className="px-12 py-20 scroll-mt-[60px]">
      <div className="reveal">
        <p className="text-[#F5C842] text-xs font-['Syne'] font-bold uppercase tracking-[0.15em] mb-3">
          ⚡ What I Do
        </p>
        <h2 className="font-['Syne'] font-extrabold text-4xl mb-2">Core Competencies</h2>
        <div className="w-12 h-[3px] bg-[#F5C842] rounded-full mb-8" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 reveal">
        {skills.map((skill, idx) => (
          <div
            key={idx}
            className="bg-[#181c27] border border-white/5 rounded-2xl p-7 relative overflow-hidden
              transition-all duration-300 hover:-translate-y-1 hover:border-[#F5C84230]
              hover:shadow-[0_12px_40px_#00000050] group"
            style={{ transitionDelay: `${idx * 0.05}s` }}
          >
            {/* Gold left border on hover */}
            <div className="absolute top-0 left-0 w-1 h-full bg-[#F5C842] rounded-l-2xl
              scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom" />
            <div className="text-4xl mb-4">{skill.icon}</div>
            <h3 className="font-['Syne'] font-bold text-lg mb-2">{skill.title}</h3>
            <p className="text-[13px] text-[#7a8099] leading-relaxed">{skill.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
