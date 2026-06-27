# Benjamin Ramon — Personal Website

A responsive personal portfolio website for **Benjamin Ramon**, Educator and IT Consultant from the United Kingdom. Built with HTML, CSS, JavaScript, and Bootstrap 5.

## About

This site showcases professional services, expertise, and contact information. It is designed as a clean, modern single-page portfolio suitable for educators and IT consultants.

## Features

- **Responsive design** — Works on desktop, tablet, and mobile
- **Single-page layout** — Home, About, Services, Expertise, and Contact sections
- **Bootstrap 5** — Grid system, components, and utilities
- **Custom styling** — Dark hero section, gradient accents, and card-based layout
- **Scroll animations** — Fade-in effects, animated counters, and skill bars
- **Contact form** — Client-side validation with success feedback
- **Sticky navigation** — Active section highlighting on scroll

## Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Page structure and semantics |
| CSS3 | Custom layout, colors, and animations |
| JavaScript (ES6) | Interactivity and form handling |
| [Bootstrap 5.3](https://getbootstrap.com/) | Responsive framework |
| [Bootstrap Icons](https://icons.getbootstrap.com/) | Icon set |
| [Google Fonts](https://fonts.google.com/) | Inter & Playfair Display |

## Project Structure

```
01_Website_Project/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Custom styles
├── js/
│   └── main.js         # JavaScript functionality
└── README.md           # Project documentation
```

## Getting Started

### Prerequisites

No build tools or package manager required. A modern web browser is enough.

### Local Development

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   cd YOUR_REPO_NAME
   ```

2. Open the site:

   - **Option A:** Double-click `index.html` to open it in your browser
   - **Option B:** Use a local server (recommended):

     ```bash
     # Python 3
     python -m http.server 8080

     # Node.js (if npx is available)
     npx serve .
     ```

3. Visit `http://localhost:8080` in your browser.

## Deploy to GitHub Pages

1. Push this project to a GitHub repository.
2. Go to **Settings → Pages** in your repository.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder.
5. Click **Save**. Your site will be published at:

   ```
   https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
   ```

> **Note:** Ensure `index.html` is in the repository root so GitHub Pages serves it as the homepage.

## Customization

| Item | Location |
|------|----------|
| Name, bio, and content | `index.html` |
| Colors and styling | `css/style.css` (`:root` variables) |
| Animations and form logic | `js/main.js` |
| Email address | Contact section in `index.html` |
| Social media links | Contact section in `index.html` |
| Profile photo | Replace the hero avatar block in `index.html` |

### Color Variables

Primary colors are defined in `css/style.css`:

```css
:root {
  --primary: #2563eb;
  --highlight: #93c5fd;
  --dark: #0f172a;
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

**Benjamin Ramon**  
Educator & IT Consultant — United Kingdom

---

If you find this project useful, consider giving it a star on GitHub.
