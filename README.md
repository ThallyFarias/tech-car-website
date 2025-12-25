# AutoPrestige 🚗

> **Experience the Power of Precision** — A premium landing page for luxury automotive dealerships.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## ✨ Features

- **Modern & Responsive Design** — Fully responsive layout that looks stunning on all devices
- **Hero Section** — Eye-catching hero with call-to-action buttons
- **Car Inventory Grid** — Filterable vehicle cards by category (Sedan, SUV, Coupe, Sport)
- **Animated Stats** — Counter animations for key metrics
- **Customer Testimonials** — Social proof section with user reviews
- **WhatsApp Integration** — Floating WhatsApp button for instant contact
- **Smooth Scroll Navigation** — Seamless navigation between sections

## 🛠️ Tech Stack

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, Flexbox, Grid, animations
- **JavaScript** — Vanilla JS for interactivity
- **Google Fonts** — Barlow Condensed & Inter
- **Remix Icons** — Modern icon library

## 📁 Project Structure

```
tech-car-website/
├── assets/           # Images and media files
├── css/
│   └── styles.css    # Main stylesheet
├── js/
│   └── main.js       # JavaScript functionality
├── index.html        # Main HTML file
├── design.json       # Design tokens configuration
└── README.md         # This file
```

## 🚀 Getting Started

1. **Clone or download** this repository
2. **Open** `index.html` in your browser
3. That's it! No build tools or dependencies required.

### Using a Local Server (Optional)

For the best development experience, use a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (npx)
npx serve .

# Using VS Code
# Install "Live Server" extension and click "Go Live"
```

## 🎨 Customization

### Colors

The primary accent color is **#0066FF**. You can customize colors in `css/styles.css`:

```css
:root {
  --primary-color: #0066ff;
  --bg-dark: #0a0a0a;
  --text-light: #ffffff;
}
```

### Images

Replace images in the `assets/` folder:

- `hero-bg.jpg` — Hero background
- `who-we-are.jpg` — About section image
- `car-1.jpg`, `car-2.jpg` — Vehicle thumbnails

### WhatsApp

Update the WhatsApp number in `index.html`:

```html
<a href="https://wa.me/YOUR_NUMBER_HERE" class="whatsapp-float"></a>
```

## 📱 Sections

| Section              | Description                                       |
| -------------------- | ------------------------------------------------- |
| **Header**           | Navigation with logo and menu links               |
| **Hero**             | Main banner with CTA and social links             |
| **Who We Are**       | About the dealership with key features            |
| **Stats**            | Animated counters (Satisfaction, Cars Sold, etc.) |
| **Top Features**     | Filterable car inventory grid                     |
| **Drive Your Dream** | Promotional section with countdown                |
| **Testimonials**     | Customer reviews carousel                         |
| **Footer**           | Contact form, links, and copyright                |

## 📄 License

This project is free to use for personal and commercial purposes.

---

<p align="center">
  Made with ThallyFarias❤️ for automotive enthusiasts
</p>
