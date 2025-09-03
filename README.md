# 🌟 Daily Inspiration - Quote Generator

A beautiful, modern web application that serves random inspirational quotes with a favorites system. Built with Node.js, Express, and vanilla JavaScript.

![Quote Generator Preview](https://img.shields.io/badge/Status-Complete-brightgreen)

## ✨ Features

- 🎲 **Random Quote Generation** - Get inspired with quotes from famous personalities
- ❤️ **Favorites System** - Save your favorite quotes locally
- 📱 **Responsive Design** - Works perfectly on desktop and mobile
- ⚡ **Fast & Lightweight** - Vanilla JavaScript, no heavy frameworks
- 🎨 **Beautiful UI** - Modern gradient design with smooth animations
- ⌨️ **Keyboard Shortcuts** - Spacebar for new quote, Ctrl+F to favorite
- 💾 **Local Storage** - Your favorites persist between sessions

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation

1. **Clone or download the project**
   ```bash
   cd quote-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🛠️ Project Structure

```
quote-generator/
├── server.js          # Express backend server
├── quotes.json        # Quote database (20 inspirational quotes)
├── package.json       # Node.js dependencies and scripts
├── README.md          # Project documentation
└── public/           
    ├── index.html     # Frontend HTML structure
    ├── style.css      # Modern CSS styling
    └── script.js      # Frontend JavaScript logic
```

## 🎯 API Endpoints

- `GET /` - Serve the main application
- `GET /api/quotes/random` - Get a random quote
- `GET /api/quotes` - Get all quotes
- `GET /api/quotes/:id` - Get specific quote by ID
- `GET /api/health` - Health check endpoint

## 🚀 Deployment Options

### Vercel (Recommended)
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Netlify
1. Build the project: `npm run build` (if you add a build step)
2. Deploy the `public` folder to Netlify
3. Add `server.js` as a Netlify Function

### Heroku
1. Create a `Procfile`: `echo "web: node server.js" > Procfile`
2. Deploy to Heroku using Git

## 🎨 Customization

### Adding New Quotes
Edit `quotes.json` and add new quote objects:
```json
{
  "id": 21,
  "text": "Your inspiring quote here",
  "author": "Author Name"
}
```

### Styling
Modify `public/style.css` to customize:
- Colors (change the gradient in `body`)
- Fonts (update the Google Fonts import)
- Layout and spacing

### Features
Add new features by extending the `QuoteGenerator` class in `script.js`

## 🔧 Development

### Available Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server (same as start)

### Environment Variables
- `PORT` - Server port (default: 3000)

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## ⭐ Acknowledgments

- Inspirational quotes from various famous personalities
- Built with modern web technologies
- Designed for daily motivation and inspiration

---

**Made with ❤️ for daily inspiration**

Enjoy your daily dose of motivation! 🌟
