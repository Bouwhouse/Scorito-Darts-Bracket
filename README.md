# 🎯 PDC World Darts Championship 2026 - Interactive Bracket Predictor

A modern, interactive web application for predicting the PDC World Darts Championship 2026 bracket and building your optimal Scorito fantasy team.

[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)](https://www.ecmascript.org/)
[![HTML5](https://img.shields.io/badge/HTML-5-orange.svg)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS-3-blue.svg)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](#license)

## ✨ Features

### 🎲 Interactive Bracket Management
- **Click-to-Select**: Easily pick winners by clicking on players in each matchup
- **Auto-Progression**: Winners automatically advance to the next round
- **Smart Clearing**: Changing a pick automatically clears all dependent future rounds
- **Quarter Navigation**: Seamless tab navigation between quarters (Q1-Q4) and Finals
- **Visual Feedback**: Clear winner highlighting with smooth animations

### 🏆 Scorito Fantasy Team Integration
- **Smart Recommendations**: AI-powered team suggestions based on your predictions
- **Class-Based System**: Players categorized into classes A-F with requirements:
  - Class A-D: 3 players each
  - Class E-F: 4 players each
- **Win Predictions**: See predicted wins for each player in your team
- **Optimized Selection**: Algorithm considers both predicted performance and seeding

### 🎨 Modern User Experience
- **Custom Modal Dialogs**: Polished modals replacing browser alerts
- **Dark/Light Themes**: Beautiful theme toggle with localStorage persistence
- **Smooth Animations**: Professional slide-in effects and transitions
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Player Nicknames**: Toggle nickname display ('The Iceman', 'Mighty Mike', etc.)

### 💾 Data Management
- **Auto-Save**: All predictions automatically saved to browser localStorage
- **Export Function**: Download predictions as formatted text file
- **Reset Option**: Clear bracket with confirmation dialog
- **Data Validation**: Built-in validation ensures data integrity

### 🔗 Social Sharing
- **Shareable Links**: Generate a unique URL for your specific predictions
- **One-Click Copy**: Easily copy link to clipboard to share with friends
- **Auto-Loading**: Opening a shared link automatically loads the predicted bracket
- **Secure Encoding**: Predictions encoded in URL-safe format


### ♿ Accessibility
- **Semantic HTML5**: Proper document structure with `<nav>`, `<main>` elements
- **ARIA Labels**: Full screen reader support
- **Keyboard Navigation**: Tab-friendly interface
- **High Contrast**: WCAG-compliant color schemes

## 🚀 Quick Start

### Option 1: Direct Usage
```bash
# Clone or download the repository
cd Scorito-Darts-Bracket-main

# Open in browser
open index.html  # macOS
xdg-open index.html  # Linux
start index.html  # Windows
```

### Option 2: Local Server (Recommended)
```bash
# Using Python 3
python3 -m http.server 8000

# Using Node.js
npx http-server

# Then open http://localhost:8000 in your browser
```

### Option 3: Live Server Extension
Use the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) VS Code extension for instant reload during development.

## 📖 How to Use

### Making Predictions
1. **Navigate Quarters**: Click tabs (Quarter 1-4, Finals) to view different sections
2. **Select Winners**: Click on a player's name to advance them to the next round
3. **View Progress**: Selected players are highlighted in green
4. **Modify Picks**: Click a different player to change your selection
5. **Note**: Changing early-round picks automatically clears affected future rounds

### Scorito Team Advice
1. Click the **"Get Advice"** button in the header
2. View recommended players for each class (A-F)
3. Recommendations based on:
   - Number of predicted wins
   - Player seeding/ranking
   - Class distribution requirements

### Managing Your Bracket
- **Export**: Download your predictions as `pdc-2026-predictions.txt`
- **Reset**: Clear all selections (with confirmation)
- **Theme**: Toggle between light and dark modes
- **Nicknames**: Show/hide player nicknames

### Sharing Your Bracket
1. Click the **"🔗 Share Bracket"** button in the header
2. A modal will appear with your unique shareable link
3. Click **"Copy Link"** to copy it to your clipboard
4. Send the link to friends! When they open it, they'll see your predictions


## 🏗️ Project Structure

```
Scorito-Darts-Bracket-main/
├── index.html          # Application entry point
├── styles.css          # Styling with CSS variables
├── app.js              # Core application logic
├── data.js             # Player data and bracket structure
├── README.md           # This file
└── assets/             # Icons and images
    ├── favicon.png
    ├── apple-touch-icon.png
    └── web-app-manifest-*.png
```

## 🛠️ Technical Details

### Technologies
- **Vanilla JavaScript (ES6+)**: No frameworks, pure modern JS
- **CSS3 Custom Properties**: Dynamic theming system
- **HTML5 Semantic Elements**: Accessibility-first structure
- **LocalStorage API**: Client-side data persistence
- **Google Fonts**: Inter & Outfit typefaces

### Code Architecture

#### Configuration (`app.js`)
```javascript
const CONFIG = {
    STORAGE_KEYS: {...},      // LocalStorage management
    ROUNDS: {...},            // Tournament structure
    QUARTER_CONFIGS: {...},   // Tab configurations
    SCORITO_REQUIREMENTS: {...} // Fantasy team rules
};
```

#### Modular Organization
- **State Management**: Centralized application state
- **Modal System**: Custom dialog components
- **Bracket Logic**: Game rules and progression
- **Rendering Engine**: Efficient DOM updates
- **Error Handling**: Graceful fallbacks for localStorage failures

#### Data Validation (`data.js`)
```javascript
// Validates 128 players, class distribution, data integrity
validateBracketData();
```

### Browser Compatibility
- **Chrome/Edge**: 90+
- **Firefox**: 88+
- **Safari**: 14+
- **Opera**: 76+

**Requirements**: ES6 support, LocalStorage API, CSS Custom Properties

## 📊 Player Data

The bracket includes all 128 players from the PDC World Darts Championship 2026:
- **Seeded Players**: Ranks 1-96
- **Unseeded Players**: Qualifier winners
- **Class Distribution**: A (6 players) → F (lowest tier)
- **Metadata**: Country flags, nicknames, tournament seeding

## 🎨 Customization

### Modifying Theme Colors
Edit CSS custom properties in `styles.css`:
```css
:root {
    --accent-color: #2563eb;  /* Primary brand color */
    --class-a-color: #ef4444; /* Class A badge color */
    /* ... more variables */
}
```

### Updating Player Data
Edit `bracketData` array in `data.js`:
```javascript
const bracketData = [
    { 
        name: "Player Name", 
        seed: 1, 
        class: "A", 
        flag: "🏴", 
        nickname: "The Ace" 
    },
    // ... 127 more players
];
```

## 🧪 Development

### Code Quality Features
- ✅ JSDoc documentation for all functions
- ✅ Error handling with try-catch blocks
- ✅ Modular code organization
- ✅ No global namespace pollution
- ✅ Consistent code formatting
- ✅ Data validation on load

### Performance Optimizations
- Efficient DOM manipulation (minimal reflows)
- Event delegation where applicable
- LocalStorage caching
- CSS animations via GPU-accelerated properties

## 🐛 Troubleshooting

### Predictions Not Saving
- **Issue**: Browser blocking localStorage
- **Solution**: Check browser privacy settings, ensure cookies/storage enabled

### Console Errors
- **Check**: Open DevTools (F12) → Console tab
- **Look For**: Data validation output, error messages
- **Common Fix**: Clear localStorage and refresh

### Styling Issues
- **Issue**: Theme not loading correctly
- **Solution**: Hard refresh (Ctrl+Shift+R / Cmd+Shift+R)

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

### Development Setup
```bash
git clone https://github.com/yourusername/Scorito-Darts-Bracket.git
cd Scorito-Darts-Bracket
# No build step required - pure vanilla JS!
```

## 📝 Future Enhancements

Potential improvements for future versions:
- [ ] TypeScript migration for type safety
- [ ] Unit test coverage with Jest
- [ ] Progressive Web App (PWA) with offline support
- [ ] Drag-and-drop bracket interaction
- [ ] Social sharing with URL-encoded predictions
- [ ] Live score integration
- [ ] Multi-language support
- [ ] Historical tournament data comparison

## 📄 License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2025 Erik Bouwhuis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 🙏 Acknowledgments

- **PDC**: Professional Darts Corporation for the tournament
- **Scorito**: Fantasy sports platform integration
- **Google Fonts**: Inter and Outfit typefaces
- **Community**: All contributors and users

## 📧 Contact

**Erik Bouwhuis**

---

<div align="center">
Made with ❤️ for darts fans worldwide | Built with vanilla JavaScript
</div>
