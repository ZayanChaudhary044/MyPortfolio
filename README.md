# Yusuf Chaudhary - Portfolio Website

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation & Running

1. **Navigate to the project directory** (wherever you extracted this folder):
   ```bash
   cd portfolio-project
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and go to the URL shown in the terminal (usually `http://localhost:5173`)

## 📦 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## 🛠️ Built With

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

## 📁 Project Structure

```
portfolio-project/
├── src/
│   ├── App.jsx          # Main portfolio component
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles with Tailwind
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
└── postcss.config.js    # PostCSS configuration
```

## 🎨 Customization

### Update Your Information
Edit `src/App.jsx` to customize:
- Personal information (name, email, links)
- Experience details
- Project descriptions
- Skills and certifications

### Change Colors
The portfolio uses an amber/orange color scheme. To change:
1. Open `src/App.jsx`
2. Search for color classes like `amber-400`, `orange-500`, etc.
3. Replace with your preferred Tailwind colors

### Add Sections
Add new sections by following the existing pattern in `src/App.jsx`:
```jsx
<section id="new-section" className="py-24 px-6">
  {/* Your content */}
</section>
```

## 🚢 Deployment

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Vite and deploy!

### Deploy to Netlify
1. Run `npm run build`
2. Upload the `dist` folder to Netlify
3. Or connect your GitHub repo for automatic deployments

### Deploy to GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
3. Add to vite.config.js:
   ```js
   base: '/repository-name/'
   ```
4. Run `npm run deploy`

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contact

**Yusuf Chaudhary**
- Email: zayanchaudhary04@gmail.com
- LinkedIn: [linkedin.com/in/YusufChaudhary](https://linkedin.com/in/YusufChaudhary)
- GitHub: [github.com/ZayanChaudhary044](https://github.com/ZayanChaudhary044)

---

Made with ❤️ using React and Tailwind CSS
