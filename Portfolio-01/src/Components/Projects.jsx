import React from "react";

const projects = [
  {
    emoji: "📝",
    title: "Exam Held System ",
    tags: ["Java", "SQL", "JavaScript", "APIs","HTML","CSS"],
    desc: "Developed an online examination system in JAVA, provides a platform for conducting exams efficiently with automated grading. It is user authentication, question management, timed exams, real-time monitoring, and instant results. ",
    url: "",
  },
  {
    emoji: "🧐",
    title: "EmojiOS ",
    tags: ["React", "API", "JavaScript"],
    desc: "Reactjs Project that detects emotions via camera and text both and change the theme or play music in background.",
    url: "https://github.com/KhushiCh1711/Mood-detector-app",
  },
  {
    emoji: "👩🏻‍💻",
    title: "AI Assistant",
    tags: ["Javascript", "API"],
    desc: "Real-time voice AI Assistant for making work easy via just saying not more typing.",
    url: "https://github.com/KhushiCh1711/AI-Assistant",
  },
  {
    emoji:"💼",
    title: "Web developer Internship Website",
    tags: ["React", "TailwindCSS", "API"],
    desc: "End-to-end feature for easily apply for internships.",
    url: "https://github.com/KhushiCh1711/Cognifyz-interns-website",
  },
  {
    emoji: "🌧️",
    title: "Weather Detector ",
    tags: ["JavaScript","API","HTML","CSS"],
    desc: "When i learnt javascript then i built this weather detector website. Its work flow is very smooth and easy.",
    url: "https://github.com/KhushiCh1711/Weather.12",
  },
  {
    emoji: "✈️",
    title: "Tour Guidence ",
    tags: ["JavaScript","API","HTML","CSS"],
    desc: "A website that guide tourists for their tour and can not be get any troublence in the way.",
    url: "https://github.com/KhushiCh1711/Tour-Guidence-website",
  },
  {
    emoji: "🍔",
    title: "Restarunat Website  ",
    tags: ["HTML", "CSS"],
    desc: "It is my first project as a web developer using HTML & CSS. When i just learnt the basics of web development then i built this website for my practice.",
    url: "https://github.com/KhushiCh1711/Restaurant-Website-",
  }
];

function Projects({ showToast }) {
  const handleClick = (url) => {
    if (url) window.open(url, "_blank");
    else showToast("🔗 Link coming soon!");
  };

  return (
    <section
      id="projects"
      className="px-12 py-20 bg-[#181c27] border-y border-white/5 scroll-mt-[60px]"
    >
      <div className="reveal">
        <p className="text-[#F5C842] text-xs font-['Syne'] font-bold uppercase tracking-[0.15em] mb-3">
          💼 Portfolio
        </p>
        <h2 className="font-['Syne'] font-extrabold text-4xl mb-2">Featured Projects</h2>
        <div className="w-12 h-[3px] bg-[#F5C842] rounded-full mb-8" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 reveal">
        {projects.map((p, i) => (
          <div
            key={i}
            onClick={() => handleClick(p.url)}
            className="bg-[#0f1117] border border-white/5 rounded-2xl overflow-hidden
              cursor-pointer transition-all duration-300 hover:-translate-y-1
              hover:shadow-[0_16px_48px_#00000060] hover:border-[#F5C84230] group"
          >
            <div className="h-40 flex items-center justify-center text-5xl bg-[#1e2333]">
              {p.emoji}
            </div>
            <div className="p-5">
              <div className="flex gap-2 flex-wrap mb-3">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-['Syne'] font-semibold bg-[#F5C84218]
                      text-[#F5C842] border border-[#F5C84230] rounded px-2 py-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="font-['Syne'] font-bold text-base mb-1.5">{p.title}</h3>
              <p className="text-[13px] text-[#7a8099] leading-relaxed">{p.desc}</p>
              <p className="text-[12px] text-[#F5C842] font-semibold mt-3 group-hover:underline">
                View on GitHub →
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
