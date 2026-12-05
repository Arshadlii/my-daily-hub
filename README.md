# 🚀 My Daily Hub – Personal Productivity Dashboard

A personal productivity dashboard that brings all your frequently used websites into one place. Instead of searching for websites every day, access your favorite tools, development resources, learning platforms, and other websites through a single dashboard.

🌐 **Live Demo:** https://arshadlii.github.io/my-daily-hub/

📂 **GitHub Repository:** https://github.com/Arshadlii/my-daily-hub

## ✨ Features

- **Website Management:** Add, delete, and organize frequently used websites.
- **Search Functionality:** Quickly search saved websites.
- **Category Management:** Organize websites using predefined and custom categories.
- **Favorites:** Mark frequently used websites as favorites.
- **Drag and Drop:** Rearrange website cards easily.
- **Live Clock and Date:** Display real-time clock and date.
- **Dark and Light Mode:** Switch between different themes.
- **Dashboard Statistics:** View total websites, favorites, and website visits.
- **Recently Visited:** Track recently opened websites.
- **Import and Export:** Backup and restore website data using JSON files.
- **Progressive Web App (PWA):** Install the dashboard as a desktop application.
- **Offline Support:** Load cached application files when offline.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application functionality |
| LocalStorage | Store website information |
| JSON | Import and export backups |
| Service Workers | Offline caching |
| PWA | Installable web application |
| GitHub | Version control and repository |
| GitHub Pages | Website deployment |

## 📁 Project Structure

```text
my-daily-hub/
│
├── index.html
├── style.css
├── script.js
├── manifest.json
├── sw.js
├── icon.svg
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Arshadlii/my-daily-hub.git
```

### 2. Navigate to the project folder

```bash
cd my-daily-hub
```

### 3. Run the application

Open `index.html` using a local development server such as VS Code Live Server.

Alternatively, use Python:

```bash
python -m http.server 8000
```

Open the following address in your browser:

```text
http://localhost:8000
```

### 4. Install as a PWA

Open the deployed website in a supported browser and use its Install App option.

## 💾 Data Storage

My Daily Hub uses browser LocalStorage to maintain:

- Saved websites
- Website categories
- Favorite status
- Visit counts
- Recently visited information

The Import and Export functionality allows users to back up and restore their saved data using JSON files.

**Note:** Data is stored locally in each browser. It does not automatically synchronize across devices.

## 🌍 Deployment

The application is deployed using GitHub Pages.

**Live Website:** https://arshadlii.github.io/my-daily-hub/

## 🎯 Project Objective

The main objective of My Daily Hub is to simplify everyday browsing by providing a centralized platform for accessing frequently used websites. It demonstrates practical implementation of frontend development, DOM manipulation, browser storage, responsive UI design, and Progressive Web App technologies.

## 👩‍💻 Developer

**Arshad Ali**

GitHub: https://github.com/Arshadlii

---

⭐ If you find this project useful, consider giving the repository a star!
