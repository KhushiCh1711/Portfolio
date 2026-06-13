# 🚀 Portfolio – React + Tailwind CSS

A polished, animated personal portfolio for a Data Scientist.

## 📁 File Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx         ← Profile, CV download, socials
│   │   ├── Navbar.jsx          ← Sticky nav with active-scroll highlight
│   │   ├── About.jsx           ← Hero section with typewriter animation
│   │   ├── Resume.jsx          ← Timeline + animated skill bars
│   │   ├── Skills.jsx          ← Core competency cards
│   │   ├── Projects.jsx        ← Clickable project cards → GitHub
│   │   ├── Certifications.jsx  ← Clickable cert list
│   │   ├── Contact.jsx         ← Validated contact form + toast
│   │   └── Toast.jsx           ← Notification toasts
│   ├── hooks/
│   │   └── useToast.js         ← Reusable toast hook
│   ├── App.jsx                 ← Root layout
│   └── index.css               ← Global styles + Tailwind
├── tailwind.config.js
├── package.json
└── README.md
```

## ⚡ Quick Start

```bash
npm install
npm run dev
```

## ✏️ How to Customize

### Personal Info
- Edit **Sidebar.jsx** → name, email, phone, birthday, location, social links
- Replace `/public/profile.jpg` with your actual photo (update the `<div>` to `<img>`)

### CV Download
- In **Sidebar.jsx**, replace the `handleDownloadCV` comment with:
  ```js
  window.location.href = '/your-cv.pdf';
  ```
- Put your PDF in the `/public` folder

### Projects
- Edit the `projects` array in **Projects.jsx** with your real GitHub URLs

### Certifications
- Edit the `certs` array in **Certifications.jsx** with your real certificate links

### Contact Form (send real emails)
- Install EmailJS: `npm install @emailjs/browser`
- Replace the comment in **Contact.jsx** with your EmailJS integration

### Color Theme
- Primary gold: `#F5C842` — search & replace to change the accent color
