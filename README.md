# 🔍 CodeLens - Interactive Algorithm Learning Platform

<div align="center">

![CodeLens Banner](https://img.shields.io/badge/CodeLens-Master%20Algorithms-14B8A6?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTYgOWE2IDYgMCAxIDEgMTIgMGM2IDAgNiAxMiAwIDEybC02IDMtNi0zYy02IDAtNi0xMiAwLTEyeiIvPjwvc3ZnPg==)

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)
[![Deploy](https://img.shields.io/badge/Deploy-Vercel-black?style=flat-square&logo=vercel)](https://vercel.com)

**Master algorithms and data structures through interactive visualizations and competitive code battles.**

[🚀 Live Demo](https://c0delens.vercel.app) • [📖 Documentation](#features) • [🐛 Report Bug](https://github.com/Anuj1718/CodeLens/issues) • [✨ Request Feature](https://github.com/Anuj1718/CodeLens/issues)

</div>

---

## 📋 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Deployment](#-deployment)
- [Project Structure](#-project-structure)
- [Algorithms & Data Structures](#-algorithms--data-structures)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [Author](#-author)
- [License](#-license)

---

## 🎯 About

**CodeLens** is a modern, interactive platform designed to transform how you learn Data Structures and Algorithms. Unlike traditional static tutorials, CodeLens brings algorithms to life through:

- 🎬 **Real-time visualizations** - Watch every step as algorithms execute
- ⚔️ **Code Arena** - Race algorithms against each other to compare performance
- 📊 **Complexity analysis** - Understand Big-O notation with practical examples
- 🎮 **Interactive controls** - Play, pause, adjust speed, and control every aspect
- 🌙 **Dark mode by default** - Easy on the eyes with a sleek teal/slate design

Whether you're preparing for technical interviews, studying computer science, or just curious about how algorithms work, CodeLens makes learning engaging and effective.

---

## ✨ Features

### 🏟️ Code Arena
Race multiple sorting algorithms side-by-side! Watch Bubble Sort compete against Quick Sort and see the performance difference in real-time.

### 📊 Sorting Algorithms
- **Bubble Sort** - Simple comparison-based sorting
- **Selection Sort** - Find minimum and swap
- **Insertion Sort** - Build sorted array one item at a time
- **Merge Sort** - Divide and conquer approach
- **Quick Sort** - Efficient partitioning algorithm

### 🔍 Searching Algorithms
- **Linear Search** - Sequential search through elements
- **Binary Search** - Efficient search in sorted arrays

### 📦 Data Structures
- **Arrays** - Fundamental sequential data structure
- **Stacks** - LIFO (Last In, First Out) operations
- **Queues** - FIFO (First In, First Out) operations
- **Linked Lists** - Node-based dynamic structures
- **Trees** - Binary Search Tree with traversals
- **Graphs** - BFS and DFS visualizations
- **Hash Tables** - Key-value storage with collision handling
- **Heaps** - Min/Max heap operations

### 🎨 UI/UX
- 🌙 Dark mode by default with light mode option
- 📱 Fully responsive design
- ⚡ Smooth animations and transitions
- 🎯 Intuitive controls and navigation
- 🎨 Minimal teal/slate color palette

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Frontend** | React 19 |
| **Styling** | Tailwind CSS 4, ShadCN UI |
| **Build Tool** | Vite 6 |
| **Routing** | React Router 7 |
| **UI Components** | Radix UI, Lucide Icons |
| **Notifications** | Sonner |
| **Deployment** | Vercel |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Anuj1718/CodeLens.git
   cd CodeLens
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🚀 Deployment

### Live Site: [c0delens.vercel.app](https://c0delens.vercel.app)

CodeLens is deployed on **Vercel**:

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your CodeLens repository
   - Vercel auto-detects Vite - just click "Deploy"
   - Your site is live! 🎉

3. **Custom Domain (Optional)**
   - In Vercel dashboard, go to Settings → Domains
   - Add your custom domain

### Alternative Platforms

| Platform | Command | Notes |
|----------|---------|-------|
| **Netlify** | Drag & drop `dist` folder | Free, auto-deploys from GitHub |
| **GitHub Pages** | `npm run build` + deploy `dist` | Free, requires `base` config in vite |
| **Railway** | Connect GitHub repo | Free tier available |
| **Render** | Connect GitHub repo | Free static site hosting |
| **Cloudflare Pages** | Connect GitHub repo | Fast global CDN, free |

---

## 📁 Project Structure

```
CodeLens/
├── public/              # Static assets
│   └── _redirects       # Netlify SPA redirect
├── src/
│   ├── components/      # Reusable UI components
│   │   └── ui/          # ShadCN UI components
│   ├── context/         # React context (theme)
│   ├── lib/             # Utility functions & algorithms
│   │   ├── sorting-algorithms.js
│   │   ├── searching-algorithms.js
│   │   └── array-utils.js
│   ├── pages/           # Route pages
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Sorting.jsx
│   │   ├── Searching.jsx
│   │   ├── Learn.jsx
│   │   ├── Playground.jsx
│   │   ├── data-structures/
│   │   └── race/        # Code Arena feature
│   ├── Hero.jsx         # Landing hero section
│   ├── Navbar.jsx       # Navigation component
│   ├── Footer.jsx       # Footer component
│   ├── Layout.jsx       # App layout wrapper
│   └── main.jsx         # Entry point
├── .github/             # GitHub config
│   └── FUNDING.yml      # Sponsorship
├── index.html
├── package.json
├── vercel.json          # Vercel SPA config
├── vite.config.js
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

---

## 📚 Algorithms & Data Structures

### Sorting Algorithms

| Algorithm | Time (Best) | Time (Average) | Time (Worst) | Space |
|-----------|-------------|----------------|--------------|-------|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) |

### Searching Algorithms

| Algorithm | Time (Best) | Time (Average) | Time (Worst) | Space |
|-----------|-------------|----------------|--------------|-------|
| Linear Search | O(1) | O(n) | O(n) | O(1) |
| Binary Search | O(1) | O(log n) | O(log n) | O(1) |

---

## 🗺️ Roadmap

- [x] Sorting algorithm visualizations
- [x] Searching algorithm visualizations
- [x] Code Arena (algorithm racing)
- [x] Data structures (Arrays, Stacks, Queues, Linked Lists)
- [x] Trees (Binary Search Tree)
- [x] Graphs (BFS, DFS)
- [x] Hash Tables
- [x] Heaps (Min/Max)
- [x] Dark mode by default
- [x] Responsive design
- [x] Learning paths
- [x] Algorithm playground
- [ ] More graph algorithms (Dijkstra's, A*)
- [ ] Dynamic programming visualizations
- [ ] AVL Trees, Red-Black Trees
- [ ] Trie data structure
- [ ] Export visualizations as GIF
- [ ] Challenge mode with puzzles
- [ ] User accounts & progress tracking

---

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 👨‍💻 Author

<div align="center">

**Anuj Dhole**

Software Engineer & DSA Enthusiast

[![GitHub](https://img.shields.io/badge/GitHub-Anuj1718-181717?style=for-the-badge&logo=github)](https://github.com/Anuj1718)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-danuj1718-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/danuj1718/)
[![Twitter](https://img.shields.io/badge/Twitter-anujbtw-1DA1F2?style=for-the-badge&logo=twitter)](https://x.com/anujbtw)
[![Instagram](https://img.shields.io/badge/Instagram-an__xjj-E4405F?style=for-the-badge&logo=instagram)](https://www.instagram.com/an_xjj)
[![Email](https://img.shields.io/badge/Email-anujdhole17%40gmail.com-EA4335?style=for-the-badge&logo=gmail)](mailto:anujdhole17@gmail.com)

</div>

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**⭐ Star this repo if you found it helpful!**

Made with ❤️ by [Anuj Dhole](https://github.com/Anuj1718)

</div>
