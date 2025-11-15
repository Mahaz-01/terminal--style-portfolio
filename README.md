# 🚀 Advanced Terminal Portfolio - Mahaz Asif

An ultra-modern, interactive terminal-style portfolio built with React, featuring stunning visual effects, multiple themes, and an immersive user experience.

## ✨ Features

### Core Features
- **🖥️ Authentic Terminal Interface**: Full-featured terminal emulator with command execution
- **🎨 Multiple Themes**: 6 stunning themes (Matrix, Cyberpunk, Retro, Hacker, Neon, Particles)
- **⚡ Interactive Commands**: 20+ commands to explore portfolio content
- **📊 Live Stats Panel**: Real-time statistics and skill visualization
- **🎭 Visual Effects**: Matrix rain, particle systems, and smooth animations
- **🔊 Sound Effects**: Optional keyboard and command sounds
- **📱 Fully Responsive**: Perfect experience on all devices

### Advanced Features
- **Command History**: Navigate with ↑/↓ arrow keys
- **Tab Autocomplete**: Smart command suggestions
- **Typing Animations**: Realistic terminal typing effects
- **Boot Sequence**: Authentic system boot animation
- **Easter Eggs**: Hidden commands for fun interactions
- **Smooth Transitions**: Framer Motion powered animations
- **Glassmorphism UI**: Modern backdrop blur effects

## 🎮 Available Commands

### Core Commands
```bash
help            # Show all available commands
about           # Learn about Mahaz
skills          # View technical skills
experience      # See work experience
projects        # Check out featured projects
education       # View educational background
certifications  # See certifications
contact         # Get contact information
resume          # Download resume
```

### System Commands
```bash
clear           # Clear the terminal
whoami          # Display current user
ls              # List available sections
neofetch        # Display system information
```

### Fun Commands
```bash
sudo hire       # 😉 Try it!
matrix          # Enter the Matrix
hack            # Initiate hacking sequence
coffee          # Get some coffee
gui             # Switch to GUI mode (coming soon)
```

## 🛠️ Technologies Used

- **React 18**: Modern UI library
- **Vite**: Lightning-fast build tool
- **Framer Motion**: Smooth animations
- **React Icons**: Beautiful icon library
- **Canvas API**: Custom visual effects
- **CSS3**: Advanced styling with animations
- **Web Audio API**: Sound effects

## 🚀 Quick Start

### Installation

```bash
# Clone the repository
git clone https://github.com/mahazasif/portfolio.git

# Navigate to project directory
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at `http://localhost:3000`

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build
npm run preview
```

## 📦 Deployment

### Vercel (Recommended)

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Follow the prompts to deploy
4. Your site will be live instantly!

### Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to Netlify
3. Or connect your GitHub repository for automatic deployments

### GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
3. Run: `npm run deploy`

## 🎨 Customization

### Update Content

All content is in `src/utils/CommandHandler.js`. Update the methods to change displayed information:

```javascript
about() {
  return {
    multiline: true,
    output: `Your custom content here`
  }
}
```

### Add New Commands

```javascript
// In CommandHandler constructor
this.commands = {
  ...
  mycommand: this.myCommand.bind(this),
}

// Add method
myCommand() {
  return {
    output: 'Command output'
  }
}
```

### Change Themes

Modify theme colors in `src/App.css`:

```css
.theme-custom {
  --text-primary: #your-color;
  --text-secondary: #your-color;
  --glow-primary: rgba(your-color, 0.5);
}
```

## 🎯 Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Terminal.jsx          # Main terminal component
│   │   ├── MatrixRain.jsx        # Matrix effect
│   │   ├── ParticleBackground.jsx # Particle system
│   │   ├── ThemeSelector.jsx     # Theme switcher
│   │   ├── SoundToggle.jsx       # Sound control
│   │   └── StatsPanel.jsx        # Stats display
│   ├── utils/
│   │   └── CommandHandler.js     # Command logic & content
│   ├── App.jsx                   # Main app component
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Global styles
├── index.html
├── vite.config.js
└── package.json
```

## 🌟 Key Highlights

- **Performance**: Optimized with React 18 and Vite
- **Accessibility**: Keyboard navigation and screen reader friendly
- **SEO**: Meta tags and semantic HTML
- **Modern**: Latest web technologies and best practices
- **Maintainable**: Clean, modular, well-documented code

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

MIT License - Feel free to use this template for your own portfolio!

## 📧 Contact

- **Email**: rajasunny9299@gmail.com
- **LinkedIn**: [linkedin.com/in/mahaz-asif](https://linkedin.com/in/mahaz-asif)
- **GitHub**: [github.com/mahazasif](https://github.com/mahazasif)

---

Made with ❤️ and ☕ by Mahaz Asif
