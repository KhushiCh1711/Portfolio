import React from "react";

const certs = [
  {title: "Google Prompting Essentials Specialization", org: "Coursera ·  2026", url: "/Coursera fINAL.pdf" },
  {title: "Mastreing Google Antigraivity", org: "Analytics Vidhya ·  2026", url: "/Khushi Dhelan - 2026-05-20.pdf" },
  {title: "Prompt Engineering", org: "Coursera ·  2026", url: "/Coursera 02.pdf" },
  {title: "Introduction to Ai", org: "Coursera  · 2026", url: "/Coursera 01.pdf" },
  {title: "Speed Up Data Analysis and Presentation Building", org: "Coursera  · 2026", url: "/Coursera 03.pdf" },
  {title: "Use AI as a Creative or Expert Partner", org: "Coursera  · 2026", url: "/Coursera 04.pdf" },
  { title: "TCS iON Career Edge - Young Professional", org: "TCS iON · 2026", url: "/Khushi__5222030.pdf" },
  { title: "ICAT Completion ", org: "ICAT · 2026", url: "/Khushi Dhelan - Participation Certificate copy 2.pdf" },
  { title: "Web Developer", org: "Cognifyz IT Solutions Pvt. Ltd. · 2026", url: "/Khushi.pdf" },
  { title: "be 10x Workshop", org: "be 10x · 2025", url: "/Certificate.pdf" },
  {title: "Clude 101", org: "Claude · 2026", url: "/certificate-943nu3zu77yr-1775720213.pdf" },
  {title: "tcs iON", org: "INDIA AI · 2026", url: "/Khushi__21463.pdf" },
];

function Certifications({ showToast }) {
  const handleClick = (url) => {
    if (url && url !== "#") window.open(url, "_blank");
    else showToast("🔗 Certificate link coming soon!");
  };

  return (
    <section id="certifications" className="px-12 py-20 scroll-mt-[60px]">
      <div className="reveal">
        <p className="text-[#F5C842] text-xs font-['Syne'] font-bold uppercase tracking-[0.15em] mb-3">
          🏆 Achievements
        </p>
        <h2 className="font-['Syne'] font-extrabold text-4xl mb-2">Certifications</h2>
        <div className="w-12 h-[3px] bg-[#F5C842] rounded-full mb-8" />
      </div>

      <div className="flex flex-col gap-3 reveal">
        {certs.map((cert, i) => (
          <div
            key={i}
            onClick={() => handleClick(cert.url)}
            className="bg-[#181c27] border border-white/5 rounded-xl p-5 flex items-center gap-4
              cursor-pointer transition-all duration-200 hover:border-[#F5C84230] hover:bg-[#1e2333]
              hover:translate-x-1"
          >
            <span className="text-3xl shrink-0">{cert.icon}</span>
            <div className="flex-1">
              <h4 className="font-['Syne'] font-bold text-[15px]">{cert.title}</h4>
              <p className="text-[12px] text-[#7a8099]">{cert.org}</p>
            </div>
            <span className="text-[#F5C842] text-lg">↗</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
