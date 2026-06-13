import React from "react";
function Sidebar({ showToast }) {
  const handleDownloadCV = (e) => {
  e.preventDefault();
  showToast("Downloading resume...");
  window.location.href = "/Resume01.pdf";  // ✅ Place Resume01.pdf in public folder
};



  return (
    <aside className="w-[280px] min-h-screen bg-[#181c27] fixed left-0 top-0 z-[100]
      flex flex-col items-center px-5 py-9 border-r border-white/5">

      {/* Avatar */}
      <div className="w-[120px] h-[120px] rounded-full p-[3px] mb-4"
        style={{ background: "conic-gradient(#F5C842 0%, #ffffff30 60%, #F5C842 100%)", animation: "spin 8s linear infinite" }}>
        <div className="w-full h-full rounded-full bg-[#1e2333] flex items-center justify-center
          text-5xl font-['Syne'] font-extrabold text-[#F5C842]">
          Y
        </div>
      </div>

      <h2 className="font-['Syne'] font-extrabold text-xl mb-1">Khushi Chaudhary</h2>
      <p className="text-[#F5C842] text-sm font-medium mb-1">Full Stack Web Developer & AIML Engineer</p>

      {/* Status */}
      <p className="text-xs text-[#7a8099] mb-5 flex items-center gap-1">
        <span className="inline-block w-2.5 h-2.5 rounded-full bg-green-400"
          style={{ animation: "pulse 1.5s ease-in-out infinite" }} />
        Available for work
      </p>

      {/* Download CV */}
      <a
        href="#"
        onClick={handleDownloadCV}
        className="mb-6 bg-[#F5C842] text-[#0f1117] font-['Syne'] font-bold px-5 py-2.5
          rounded-lg flex items-center gap-2 text-sm transition-all hover:-translate-y-0.5
          hover:shadow-[0_6px_20px_#F5C84255] hover:bg-[#ffe066]"
      >
        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
          <polyline points="7 10 12 15 17 10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        Download CV
      </a>

      {/* Info rows */}
      <div className="w-full flex flex-col gap-2.5 mb-6">
        {[
          { icon: "email", label: <a href="mailto:youremail@example.com" className="hover:text-[#F5C842]">khushidhelan@gmail.com</a> },
          { icon: "phone", label: "+91 8755617075" },
          { icon: "birthday", label: "Nov 17, 2007" },
          { icon: "location", label: "Bulandshahr,Uttar Pradesh, India" },
        ].map(({ icon, label }) => (
          <div key={icon} className="flex items-center gap-2.5 text-[13px] text-[#7a8099]">
            <InfoIcon type={icon} />
            <span>{label}</span>
          </div>
        ))}
      </div>

      {/* Social links */}
      <div className="flex gap-2">
        <SocialLink href="https://github.com/KhushiCh1711" label="GitHub" icon="github" />
        <SocialLink href="https://www.linkedin.com/in/khushi-chaudhary-869b38331/" label="LinkedIn" icon="linkedin" />
        
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1);} 50%{opacity:.6;transform:scale(1.4);} }
      `}</style>
    </aside>
  );
}

function InfoIcon({ type }) {
  const icons = {
    email: <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>,
    phone: <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l.7-.7a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 15.5v1.42z"/>,
    birthday: <><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
    location: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></>,
  };
  return (
    <svg width="14" height="14" fill="none" stroke="#F5C842" strokeWidth="2" viewBox="0 0 24 24" className="shrink-0">
      {icons[type]}
    </svg>
  );
}

function SocialLink({ href, label, icon }) {
  const icons = {
    github: <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>,
    linkedin: <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>,
  };
  return (
    <a href={href} target="_blank" rel="noreferrer" title={label}
      className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center
        text-[#7a8099] transition-all hover:border-[#F5C842] hover:text-[#F5C842] hover:bg-[#F5C84210]">
      <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">{icons[icon]}</svg>
    </a>
  );
}

export default Sidebar;
