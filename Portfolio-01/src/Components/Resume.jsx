import React from "react";

const timeline = [
  {
    period: "2024 – 2027",
    title: "BCA in Computer Science",
    org: "Chaudhary Charan Singh University,Meerut, India",
    desc: "Specializing in Data Science & Machine Learning fundamentals.",
  },
  {
    period: "15/5/2026 - 15/8/2026",
    title: "Machine Learning Intership",
    org: "Unified Mentor Pvt. Ltd.",
    desc: "Specializing in all fundamentals.",
  },
  {
    period: "9/4/2026 – 9/5/2026",
    title: "Web Developer Intern",
    org: "Cognifyz IT Solutions Pvt. Ltd., Remote",
    desc: "Built ML pipelines, performed EDA, and deployed Streamlit dashboards.",
  },
  {
    period: "10/5/2026 – 10/6/2026",
    title: "Java Developer Internship",
    org: "Interinfobyte",
    desc: "Done the amazing tasks during this internship as a java developer.",
  },
];

const skillBars = [
  { name: "Python & Pandas", val: 90 },
  { name: "Machine Learning", val: 82 },
  { name: "Java", val: 95 },
  { name: "Full Stack Development", val: 95 },
  { name: "C++", val: 100 },
  { name: "C Programming", val: 100 },
  { name: "React.js", val: 90 },
  { name: "Node.js", val: 90 },
  { name: "SQL", val: 78 },
  { name: "Deep Learning", val: 65 },
  { name: "Flask / Streamlit", val: 75 },
];

function Resume() {
  return (
    <section id="resume" className="px-12 py-20 bg-[#181c27] border-y border-white/5 scroll-mt-[60px]">
      <div className="reveal">
        <p className="text-[#F5C842] text-xs font-['Syne'] font-bold uppercase tracking-[0.15em] mb-3">
          📄 Resume
        </p>
        <h2 className="font-['Syne'] font-extrabold text-4xl mb-2">Experience & Skills</h2>
        <div className="w-12 h-[3px] bg-[#F5C842] rounded-full mb-8" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start reveal">
        {/* Timeline */}
        <div>
          <h3 className="font-['Syne'] font-bold text-lg text-[#F5C842] mb-6">
            Education & Experience
          </h3>
          <div className="flex flex-col">
            {timeline.map((item, i) => (
              <div key={i} className="relative pl-7 pb-8 last:pb-0">
                {/* Line */}
                {i < timeline.length - 1 && (
                  <div className="absolute left-0 top-2 bottom-0 w-px bg-white/10" />
                )}
                {/* Dot */}
                <div className="absolute left-[-5px] top-1.5 w-[11px] h-[11px] rounded-full
                  bg-[#F5C842] border-2 border-[#181c27]" />
                <p className="text-[11px] text-[#F5C842] font-bold uppercase tracking-[0.08em] mb-1">
                  {item.period}
                </p>
                <h4 className="font-['Syne'] font-bold text-base mb-0.5">{item.title}</h4>
                <p className="text-[13px] text-[#7a8099] mb-1">{item.org}</p>
                <p className="text-[13px] text-[#8090a8] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Skill bars */}
        <div>
          <h3 className="font-['Syne'] font-bold text-lg text-[#F5C842] mb-6">
            Technical Skills
          </h3>
          <div className="flex flex-col gap-4">
            {skillBars.map(({ name, val }) => (
              <div key={name}>
                <div className="flex justify-between text-[13px] mb-1.5">
                  <span className="font-medium">{name}</span>
                  <span className="text-[#F5C842] font-bold">{val}%</span>
                </div>
                <div className="bg-white/10 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="prog-bar h-full rounded-full transition-[width] duration-[1s] ease-in-out"
                    style={{
                      width: "0%",
                      background: "linear-gradient(90deg, #F5C842, #ffe066)",
                    }}
                    data-val={val}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Resume;
