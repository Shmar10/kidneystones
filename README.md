# Kidney Stone Education & Self-Check

A single-page educational web application that helps users reflect on symptoms and lifestyle factors related to kidney stones. This tool is for **personal education only** and does not provide medical diagnosis or treatment.

## ⚠️ Important Disclaimer

This tool does not provide medical care, diagnosis, or treatment. It is for personal education only and cannot rule in or rule out kidney stones or any other condition. If you have severe symptoms, feel very unwell, or are worried about your health, seek in-person medical care right away.

## Features

### 1. Symptom Checker
- Reflects on whether symptoms might resemble patterns sometimes seen with kidney stones
- Provides risk-level categorization (emergency, high, moderate, low concern)
- Encourages seeking professional medical care when appropriate
- **Never diagnoses** - only provides educational guidance

### 2. Prevention Checkup
- Reviews lifestyle and dietary factors that may influence kidney stone risk
- Covers:
  - Hydration habits
  - Sodium/salt intake
  - Protein patterns (animal vs. plant-based)
  - Calcium/oxalate awareness
- Provides general educational suggestions
- Reminds users to consult healthcare professionals for personalized advice

## Technology Stack

- **Pure HTML5** - Semantic, accessible markup
- **Vanilla CSS3** - Responsive, mobile-first design
- **Vanilla JavaScript** - No frameworks or dependencies
- **Client-side only** - No server, no data collection, no analytics

## File Structure

```
kidneystones/
├── index.html      # Main HTML structure
├── styles.css      # All styling and responsive design
├── app.js          # All application logic and interactivity
└── README.md       # This file
```

## Setup Instructions

### Local Testing

1. Clone or download this repository
2. Open `index.html` in any modern web browser
3. No build process or server required!

### Hosting Options

#### Option 1: GitHub Pages (Recommended)

1. Create a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Kidney stone education tool"
   git branch -M main
   git remote add origin https://github.com/yourusername/kidneystones.git
   git push -u origin main
   ```

2. Enable GitHub Pages:
   - Go to your repository on GitHub
   - Click **Settings** → **Pages**
   - Under "Source", select **main branch**
   - Click **Save**
   - Your site will be live at: `https://yourusername.github.io/kidneystones/`

3. Keep repository **private** if desired:
   - Go to **Settings** → **General**
   - Scroll to "Danger Zone"
   - Click "Change repository visibility" → "Make private"
   - GitHub Pages will still work for private repos (with some limitations)

#### Option 2: Synology NAS

1. Upload all three files to your NAS web directory
2. Access via your NAS URL

#### Option 3: Any Static Web Host

Files can be hosted on:
- Netlify
- Vercel
- AWS S3
- Any web server with static file support

## Privacy & Security

- **100% client-side** - All processing happens in the browser
- **No data storage** - Nothing is saved to localStorage, cookies, or servers
- **No analytics** - No tracking or external requests
- **No backend** - No server-side code or database
- All data exists only in memory while the page is open

## Browser Compatibility

Works in all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Accessibility Features

- Semantic HTML5 elements
- Proper label associations for form inputs
- Keyboard navigation support
- Focus indicators
- Responsive touch targets (44x44px minimum)
- ARIA-friendly structure

## Mobile-First Design

- Fully responsive layout
- Touch-friendly controls
- Readable on small screens
- Progressive enhancement approach

## Customization

### Changing Colors

Edit `styles.css` and update the gradient colors:

```css
/* Main gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Modifying Questions

Edit `app.js` and update the question arrays:
- `symptomQuestions` - For symptom checker
- `preventionQuestions` - For prevention checkup

### Adjusting Evaluation Logic

Modify the evaluation functions in `app.js`:
- `evaluateSymptomAnswers()` - Symptom risk assessment logic
- `evaluatePreventionAnswers()` - Lifestyle evaluation logic

## Medical Disclaimer

This application is designed for educational purposes only. It:
- Does NOT diagnose medical conditions
- Does NOT provide treatment recommendations
- Does NOT replace professional medical advice
- ALWAYS encourages consulting healthcare professionals

## License

This is a personal educational tool. Use at your own discretion.

## Support

For medical emergencies, call emergency services or go to the nearest emergency department.

For medical questions, consult with qualified healthcare professionals.

---

**Version:** 1.0.0  
**Last Updated:** November 2025  
**Purpose:** Personal Education Only

