# Vāṇī — Voice-First English Practice for Telugu Speakers

A free, browser-only web app that helps native Telugu speakers practice spoken English using their voice.

## Features

- **Speak with Avatar**: Voice-first interaction with animated SVG avatar (blink, breathe, head-tilt, lip-sync)
- **Hands-Free Loop**: Continuous speaking practice in 6 scenarios (greeting, ordering food, asking directions, etc.)
- **Telugu Helper Mode**: Switch between English-only and Telugu-assisted modes
- **Adaptive Placement Test**: 12-question test to find your starting level
- **English Lessons**: 5 chapters × 15 lessons with Telugu translations and pronunciation tips
- **Practice Exercises**: Multiple-choice, fill-in-the-blank, and speaking exercises

## Tech Stack

- **Frontend**: React 19 + Vite 5
- **Styling**: Tailwind CSS v4 with custom `@theme` tokens
- **Voice**: Browser-native `speechSynthesis` + `webkitSpeechRecognition`
- **Fonts**: Google Fonts (Inter + Noto Sans Telugu)

## Setup

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`

## AI Settings

### BYO API (Bring Your Own API)

1. Get an OpenAI-compatible API (e.g., [FreeLLMAPI](https://freellmaapi.com), OpenAI, Anthropic, etc.)
2. Click the **Settings** (gear) button in the header
3. Select a preset or enter:
   - **Base URL**: Your API endpoint (e.g., `http://localhost:3001/v1`)
   - **Model**: Model name (e.g., `gpt-4o-mini`, `auto:fast`)
   - **API Key**: Your API key
4. Click **Test Connection** to verify
5. Click **Save**

Your API key is stored in localStorage only — never sent to any server.

### Offline Mode

If no API is configured, the app uses a built-in offline mock mode that still provides:
- Avatar interaction simulation
- Lesson content
- Voice synthesis (without AI responses)

## GitHub Pages Deployment

1. Fork this repository
2. Go to **Settings → Pages**
3. Set **Source** to `gh-pages` branch
4. The workflow automatically builds and deploys on pushes to `main`

### Manual Deploy

```bash
npm run build
# The output goes to 'dist'
```

## Project Structure

```
src/
├── App.jsx           # Main layout with tab navigation
├── main.jsx          # React entry point
├── index.css         # Tailwind v4 theme tokens + avatar animations
├── components/
│   ├── Avatar.jsx          # SVG avatar with state animations
│   ├── AISettingsModal.jsx # Settings popup
│   ├── SpeakTab.jsx        # Voice-first speaking tab
│   ├── LessonsTab.jsx      # Lessons browser
│   └── TeluguHelperToggle.jsx
├── data/
│   ├── placement.js    # 12 adaptive placement questions
│   ├── lessons.js      # Curriculum index
│   └── chapters/       # ch1.js - ch5.js (15 lessons each)
├── services/
│   ├── ai.js         # AI client with streaming + offline mock
│   └── voice.js      # Speech synthesis + recognition
└── utils/
    └── cn.js         # Class name utility
```

## Environment Variables

Create a `.env` file (gitignored) for local development:

```env
VITE_FREELLMAPI_BASE_URL=http://localhost:3001/v1
VITE_FREELLMAPI_MODEL=auto:fast
VITE_FREELLMAPI_API_KEY=your-key-here
```

## Chrome Phishing Warning

If Chrome shows a "Deceptive site ahead" or phishing warning:

1. **This is a known issue with GitHub Pages** — New GitHub Pages sites are often flagged initially
2. **The site is still safe** — All resources load over HTTPS, no malicious code
3. **To resolve**:
   - Click "Details" → "Proceed to [site]" to continue
   - Alternatively, verify the site in [Google Search Console](https://search.google.com/search-console) and submit for Safe Browsing review
   - The warning typically clears after the site gains reputation

## License

MIT — Free for personal and commercial use