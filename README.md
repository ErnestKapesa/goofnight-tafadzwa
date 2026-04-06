# A Love Letter Website for Tafadzwa 💕

A beautiful, interactive storybook-style website featuring a heartfelt poem with page-turning effects, password protection, and animated scripture display.

## Features

### 🔒 Password Protection
- Interactive number selection (6, 3, 5, 8)
- Correct answer (8) unlocks the experience
- Wrong answers show a gentle error message

### 📖 Interactive Storybook
- 11 beautifully designed pages with realistic book effects
- Smooth page-turning animations
- Responsive design for all devices
- Touch swipe support for mobile devices
- Keyboard navigation (Arrow keys/Enter)

### 🌙 Goodnight Feature
- Final page includes a special "Good Night" button
- Displays "Sweet Dreams" message
- Shows 1 Corinthians 13:4-7 with animated verses
- Floating hearts and sparkle effects

### ✨ Enhanced Features Added
1. **Ambient Particles**: Subtle floating particles in the background
2. **Page Turn Sound**: Gentle audio feedback when turning pages
3. **Touch Gestures**: Swipe left to turn pages on mobile
4. **Keyboard Navigation**: Use arrow keys or Enter to navigate
5. **Sparkle Animation**: Beautiful sparkles appear on the final screen
6. **Responsive Design**: Works perfectly on desktop, tablet, and mobile
7. **Smooth Transitions**: Professional fade and flip animations throughout

## How to Use

### Option 1: Open Directly
Simply open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge)

### Option 2: Local Server (Recommended)
For the best experience with all features:

```bash
# Using Python 3
python3 -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (if you have http-server installed)
npx http-server -p 8000
```

Then open: `http://localhost:8000`

### Option 3: Deploy Online
You can host this for free on:
- **GitHub Pages**: Push to a GitHub repo and enable Pages
- **Netlify**: Drag and drop the folder to netlify.com/drop
- **Vercel**: Deploy with `vercel` command or through their website
- **Surge**: Run `surge` in the project folder

## File Structure

```
.
├── index.html      # Main HTML structure
├── styles.css      # All styling and animations
├── script.js       # Interactive functionality
└── README.md       # This file
```

## Customization Tips

### Change the Password
Edit `script.js` line 14:
```javascript
const correctAnswer = '8'; // Change to your preferred number
```

### Modify Colors
Edit `styles.css` - main gradient colors:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Add More Pages
1. Copy a page block in `index.html`
2. Update the `data-page` number
3. Adjust the poem text
4. The script will automatically handle the new page

### Change Fonts
The website uses Google Fonts:
- Playfair Display (headings)
- Crimson Text (body text)

You can change these in the `<head>` of `index.html`

## Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Tips for Sending

1. **Zip the files**: Create a zip file with all three files
2. **Host online**: Use one of the deployment options above for a shareable link
3. **Send via email**: Attach the zip file or send the hosted link
4. **WhatsApp/SMS**: Share the hosted link

## Special Touches

- The book has a realistic spine and shadow
- Pages have a vintage paper texture
- Smooth animations create a magical experience
- The scripture verses appear one by one
- Hearts float across the screen on the final page
- Sparkles add a dreamy effect

## Credits

Created with love by Ernie for Tafadzwa ❤️

---

*"Let's not be almost something. Let's be something we both choose, fully, honestly… together."*
