import React from "react";

function Toast({ message, show }) {
  return (
    <div
      className={`fixed bottom-7 right-7 z-[999] bg-[#F5C842] text-[#0f1117] px-5 py-3 rounded-xl
        font-['Syne'] font-bold text-sm flex items-center gap-2 pointer-events-none
        transition-all duration-500 ease-in-out
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      {message}
    </div>
  );
}

export default Toast;
