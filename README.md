# 💼 Portfolio Website


Welcome to my personal developer portfolio website! This project showcases who I am, what I’ve built, and the skills I bring to the table. Built with **HTML**, **CSS**, and **JavaScript**, using **VueJS** with **Firebase Firestore** for Database Storage, and **Cloudinary** for Image Hosting, it serves as a central hub for all my professional links and personal projects.

> 🌐 **Live Site**: [jherogr.github.io/portfolio-website](https://jherogr.github.io/portfolio-website)

---

## 🚀 Features

- 🌟 Clean, responsive design
- 📱 Mobile-friendly layout
- 🎨 Interactive UI with smooth animations
- 🔗 Links to GitHub, LinkedIn, and Resume
- 🧰 Project cards filtered by color with short descriptions and repo links
- 📝 Blog articles loaded from Firebase Firestore

---

## 🛠️ Tech Stack

- **HTML5**
- **CSS3**
- **Vanilla JavaScript**
- **VueJS**
- **Firebase Firestore** – for database
- **Cloudinary** – for image hosting

---

## 📝 Blog content

The blog reads documents from the Firestore `blogposts` collection. Configure the
Firebase web app values in a local `.env.local` file using `VUE_APP_FIREBASE_API_KEY`,
`VUE_APP_FIREBASE_AUTH_DOMAIN`, `VUE_APP_FIREBASE_PROJECT_ID`,
`VUE_APP_FIREBASE_STORAGE_BUCKET`, `VUE_APP_FIREBASE_MESSAGING_SENDER_ID`, and
`VUE_APP_FIREBASE_APP_ID`; do not commit that file.

Each document supports `title`, `excerpt`, numeric `category` (`1` for Development,
`2` for Design), `featured`, `publishedAt`, and `readTime`. `sections` can be a
Firestore map with `heading` and `content` strings, as in the example below, or an
array of sections. A `slug` field is optional; when omitted, the Firestore document
ID is used for the article URL.

```text
sections: {
  heading: "Why clarity matters",
  content: "Products become harder to use when every screen tries to do too much."
}
```

---

## 🧑‍💻 About Me

I’m a developer with experience in:
- Frontend development (Vue 3, Quasar, JavaScript)
- Backend/API automation (Python, Flask)
- UI/UX Design (Google UX Design certified)
- QA testing & CI/CD pipelines

I’m currently exploring IT, full-stack, and QA/DevOps roles.

> Learning From: https://roadmap.sh/projects/github-actions-deployment-workflow

---

## 🙌 Acknowledgements

- Website inspired by designs from Justin Maller
- Icon set from [Font Awesome](https://fontawesome.com/)
- Hosted via [GitHub Pages](https://pages.github.com/)
