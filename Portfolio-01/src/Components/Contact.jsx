import React, { useState } from "react";
import emailjs from "emailjs-com";

function Contact({ showToast }) {
  // ✅ Initialize state correctly
  const [form, setForm] = useState({ name: "", reply_to: "", email: "", message: "" });

const handleChange = (e) => {
  setForm({ ...form, [e.target.name]: e.target.value });
};

const handleSubmit = (e) => {
  e.preventDefault();
  emailjs
    .sendForm("service_9vcku8j",  // service id
       "template_8i4cmdh",        //template id
        e.target, 
       "zV2g9TUguCne72Qo3")       //public api key
    .then(() => {
      showToast("✓ Message sent to your email!");
      setForm({ name: "", reply_to: "", message: "" });
    })
    .catch(() => {
      showToast("⚠️ Failed to send message!");
    });
};



  return (
    <section id="contact" className="px-12 py-20 bg-[#181c27] border-t border-white/5 scroll-mt-[60px]">
      <div className="reveal">
        <p className="text-[#F5C842] text-xs font-['Syne'] font-bold uppercase tracking-[0.15em] mb-3">
          ✉️ Contact
        </p>
        <h2 className="font-['Syne'] font-extrabold text-4xl mb-2">Let's Talk</h2>
        <div className="w-12 h-[3px] bg-[#F5C842] rounded-full mb-8" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-[900px] reveal">
        {/* Left info */}
        <div>
          <p className="text-[#7a8099] text-[15px] leading-relaxed mb-6">
            Have a project in mind or just want to say hi? Drop me a message and I'll get back to you within 24 hours.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
          <input
            name="name"                // ✅ matches {{name}}
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className="w-full bg-[#1e2333] border border-white/10 rounded-lg px-4 py-3 text-[#e8eaf0] text-sm"
          />
          <input
             name="email"                // ✅ matches {{email}} in template
             value={form.email}
             onChange={handleChange}
             placeholder="Your Email (for display)"
             type="email"
             required
             className="w-full bg-[#1e2333] border border-white/10 rounded-lg px-4 py-3 text-[#e8eaf0] text-sm"
           />
           
           <input
             name="reply_to"             // ✅ matches {{reply_to}} in template
             value={form.reply_to}
             onChange={handleChange}
             placeholder="Your Email (for reply)"
             type="email"
             required
             className="w-full bg-[#1e2333] border border-white/10 rounded-lg px-4 py-3 text-[#e8eaf0] text-sm"
           />

          <textarea
            name="message"             // ✅ matches {{message}}
            value={form.message}
            onChange={handleChange}
            placeholder="Your Message..."
            rows={4}
            required
            className="w-full bg-[#1e2333] border border-white/10 rounded-lg px-4 py-3 text-[#e8eaf0] text-sm"
          />
          <button
            type="submit"
            className="self-start bg-[#F5C842] text-[#0f1117] font-['Syne'] font-bold px-6 py-2.5 rounded-lg"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
