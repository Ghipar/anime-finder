# 🎬 Anime Finder App (React + TypeScript + Tailwind CSS)

## 📌 Project Description
This project is a simple anime search web application built using:
- **React (TypeScript)**
- **Tailwind CSS**
- **Vite**
- **Jikan API (Unofficial MyAnimeList API)**

Users can search for anime titles, view top anime by default, and see anime details by clicking on a card.

---

## 🚀 Features
✅ Real-time anime search (with debounce to prevent API spam)  
✅ Responsive grid layout (Tailwind)  
✅ Card hover animation  
✅ Dark modern UI  
✅ API integration with Jikan (v4)

---

## 🛠️ Tech Stack
- **Frontend:** React + TypeScript
- **Styling:** Tailwind CSS
- **Routing:** React Router DOM
- **Build Tool:** Vite
- **API:** [Jikan API v4](https://docs.api.jikan.moe/)

---

## 🧱 Folder Structure

```
anime-search/
├── src/
│   ├── features/
│   │   ├── search/
│   │   │   ├── SearchPage.tsx
│   │   │   └── AnimeCard.tsx
│   │   └── detail/
│   │       └── DetailPage.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── prompts.md
```

---

## ⚙️ Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Ghipar/anime-finder.git
   cd anime-finder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview the production build**
   ```bash
   npm run preview
   ```

---

## 🌐 Deployment (Vercel)
You can deploy easily with [Vercel](https://vercel.com):

1. Push your project to GitHub  
2. Go to [Vercel Dashboard](https://vercel.com) → **New Project**
3. Import your GitHub repo  
4. Keep all settings default (Vite is auto-detected)  
5. Click **Deploy**

✅ Done! Your Anime Finder app will be live in seconds.

---

## 📄 API Reference
**Base URL:** `https://api.jikan.moe/v4`

Examples:
- Get top anime:
  ```
  https://api.jikan.moe/v4/top/anime
  ```
- Search anime by query:
  ```
  https://api.jikan.moe/v4/anime?q=naruto
  ```

---

## 💡 Future Improvements
- Add anime detail page  
- Add pagination or infinite scroll  
- Add loading skeletons  
- Support for dark/light mode toggle  
- Favorite anime storage (using localStorage)

---

## 👨‍💻 Author
**Givari**  
Developed with ❤️ using React, TypeScript, and Tailwind CSS.
