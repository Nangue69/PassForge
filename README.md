<div align="center">

# 🔐 PassForge

### Modern Password Generator

**Secure • Offline • PWA • Responsive • Internationalized**

A modern password generator built with **HTML5**, **CSS3** and **Vanilla JavaScript**.

Designed with simplicity, security and user experience in mind, PassForge generates strong passwords directly in your browser without sending any data over the Internet.

</div>

---

## 📸 Screenshots

## 📸 Screenshots

| ☀️ Light Mode | 🌙 Dark Mode | 📱 Mobile PWA |

![Dark Mode](./assets/screenshots/dark-mode.png) ![Light Mode](./assets/screenshots/light-mode.png) ![Mobile Pwa](./assets/screenshots/mobile-pwa.png)

---

## ✨ Features

* 🔐 Secure password generation
* 📏 Adjustable password length
* 🔤 Uppercase, lowercase, numbers and symbols
* 🚫 Option to exclude ambiguous characters
* 📊 Real-time password strength indicator
* 👁️ Show / Hide generated passwords
* 📋 One-click copy to clipboard
* 🕒 Local password history
* 🗑️ Clear history with a single click
* 💾 Persistent user preferences
* 🌍 English and Spanish support
* 🌙 Light and Dark themes
* 📱 Fully responsive interface
* ⚡ Installable Progressive Web App (PWA)
* 📦 Offline support using a Service Worker

---

## 🛠️ Built With

PassForge was built using modern web technologies without external frameworks, focusing on clean architecture, maintainability and performance.

* **HTML5** — Semantic and accessible markup
* **CSS3** — Responsive layout, custom properties and modern styling
* **Vanilla JavaScript (ES Modules)** — Modular architecture without external libraries
* **LocalStorage API** — Persistent user settings and password history
* **Clipboard API** — One-click password copying
* **Service Worker** — Offline support and asset caching
* **Web App Manifest** — Installable Progressive Web App experience

---

## 📂 Project Structure

```text
PassForge/
│
├── CSS/
│   └── styles.css
│
├── img/
│   ├── icon-192.png
│   ├── icon-512.png
│   └── ...
│
├── js/
│   ├── app.js
│   ├── clipboard.js
│   ├── dom.js
│   ├── generator.js
│   ├── history.js
│   ├── i18n.js
│   ├── settings.js
│   ├── storage.js
│   ├── strength.js
│   ├── theme.js
│   └── ui.js
│
├── index.html
├── manifest.json
├── service-worker.js
└── README.md
```

The project follows a modular architecture where each JavaScript module has a single responsibility, making the code easier to maintain and extend.

## 🚀 Getting Started

### Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/PassForge.git
```

Replace `YOUR_USERNAME` with your GitHub username after publishing the repository.

---

### Navigate to the project

```bash
cd PassForge
```

---

### Start a local server

Because the project uses JavaScript ES Modules, it must be served from a local web server.

One simple option is:

```bash
npx serve .
```

Then open your browser at:

```text
http://localhost:3000
```

---

## 📱 Progressive Web App

PassForge is a fully installable Progressive Web App.

Features include:

* 📦 Offline support
* ⚡ Fast loading through cached assets
* 🖥 Standalone application window
* 📲 Installable on desktop, tablet and mobile devices

Once deployed over HTTPS (for example using GitHub Pages), the application can be installed directly from supported browsers.

---

## 🌍 Internationalization

PassForge currently supports:

* 🇬🇧 English
* 🇪🇸 Spanish

The selected language is automatically saved and restored every time the application starts.

---

## 🎨 Themes

The application includes two built-in visual themes:

* ☀️ Light Mode
* 🌙 Dark Mode

The selected theme is also persisted locally for a consistent user experience across sessions.

## 🗺 Roadmap

PassForge has been developed following an incremental versioning strategy, where each release introduces meaningful improvements while keeping the application stable and maintainable.

### ✅ Version 1.0

* Initial password generator
* Configurable password length
* Character set selection

### ✅ Version 1.1

* English / Spanish internationalization
* Light and Dark themes
* Persistent settings
* Local password history
* Improved user interface

### ✅ Version 1.2

* Progressive Web App (PWA)
* Offline support
* Installable application
* Custom application icons
* Clipboard compatibility improvements

---

## 🚀 Future Improvements

Although PassForge is considered feature-complete, future updates may include:

* 🇳🇱 Dutch language support
* 🔒 Password entropy analysis
* 🔔 Toast notifications
* 📤 Export password history
* ♿ Additional accessibility improvements
* 🎨 UI polish and micro-animations

---

## 🤝 Contributing

Suggestions, improvements and constructive feedback are always welcome.

If you would like to contribute, feel free to fork the repository, open an issue or submit a pull request.

---

## 📄 License

This project is licensed under the **MIT License**.

---

<div align="center">

### 🔐 PassForge

Built with ❤️ using **HTML5**, **CSS3** and **Vanilla JavaScript**

Part of the **Forge Apps** collection.

</div>
