# Sunao — Voice-First Multilingual Feedback Platform for Indian SMBs

**Sunao** is a voice-first customer feedback and merchant insights prototype built for local Indian businesses (cafes, street-food outlets, salons, and neighborhood grocery stores). Customers scan a store QR code, speak naturally in their own language or code-switched mix (such as Kanglish, Hinglish, or Tanglish), and business owners get structured sentiment insights and a voice-driven insights assistant.

## Quick Start (One Command via Docker Compose)

This project starts with a single command and **does not require any API keys or a `.env` file** to run.

        git clone https://github.com/SagarM-20/sunao-voice-feedback.git
    cd sunao-voice-feedback
    docker compose up --build

Once the container starts, open your browser at **http://localhost:3000**.

To stop the app:

    docker compose down

### Local Development (Optional, Without Docker)

    npm install
    npm run dev

The app runs on **http://localhost:3000**.

## Environment Variables & Demo Mode

| Variable | Required? | Description |
| :--- | :--- | :--- |
| `VITE_GEMINI_API_KEY` | **Optional** | Google Gemini API key (`gemini-3-flash-preview`) used for live multimodal audio transcription, code-switched English translation, aspect-level sentiment analysis, and owner voice Q&A. |

### How the App Works Without API Keys (`Key Not Set • Demo Mode`)
- See `.env.example` for placeholder configuration. **No real keys are committed to this repository.**
- If `VITE_GEMINI_API_KEY` is not set (or no `.env` file exists), Sunao starts cleanly on port `3000` and displays **`Key Not Set • Demo Mode`** in the header.
- In Demo Mode, all core flows remain fully interactive:
  1. **Sample Spoken Voices:** Built-in multilingual presets (Kanglish, Hinglish, Tanglish, Telugu, Bengali, Marathi, plus a Heavy Traffic / Horn Noise Guardrail test) with paired transcripts, English translations, and aspect sentiment breakdowns.
  2. **Live Microphone Recording:** Uses the browser's `MediaRecorder` and Web `SpeechRecognition` APIs alongside a built-in offline phrase translator and local sentiment/recommendation engine.
  3. **Owner Voice Insights Assistant:** Answers merchant questions from stored reviews with spoken **Read Aloud** summaries via Web `SpeechSynthesis`.

## What This Prototype Does

### 1. Customer Voice Journey (Mobile-First & Standalone QR Mode)
- **15 Supported Languages:** English + 14 Indian languages with localized UI scripts (Hindi, Kannada, Tamil, Telugu, Bengali, Marathi, Gujarati, Malayalam, Punjabi, Odia, Urdu, Assamese, Kashmiri, Meitei).
- **Zero-Friction Voice Capture:** Mandatory 5-emoji vibe rating, explicit recording consent, 60-second audio capture (`MediaRecorder`), playback review, and rerecord controls.
- **Noise Guardrail:** Safely detects unclear or noisy recordings without inventing words, allowing replay, rerecording, or manual text entry.
- **Genuine Google Reviews Sharing:** Auto-fills the transcribed English feedback (covering both praise and constructive criticism) into an editable box with a 1-tap copy & redirect to the business's real Google Business review page.
- **Standalone Store QR Deep-Linking:** Built-in ISO/IEC 18004 scannable QR code generator that opens an isolated customer-only view (`?biz=...&src=...&journey=customer`).

### 2. Business Owner Dashboard & Voice Assistant
- **Owner Voice Insights Assistant:** Ask questions by voice or text (e.g., *"Which issue should I fix first?"*, *"How is our emoji vibe score vs voice sentiment?"*) and hear spoken summaries grounded strictly in stored feedback records.
- **Vibe & Sentiment Analytics:** Average Vibe Score, 5-emoji Vibe Pulse, **Hidden Voice Issue** detector (flags customers who picked a happy emoji but voiced a complaint), sentiment distribution bars, and aspect-level sentiment breakdown.
- **Prioritized Actionable Recommendations:** Automatically ranks urgent operational fixes by complaint severity and rating.
- **Searchable Feedback Log:** Assigns a unique reference ID (`SUN-XXXX-XXX`) and exact date/time timestamp to every submission, with sentiment filters, audio playback, and full AI breakdown modals.
- **Responsive Device & Theme Controls:** Instant **Mobile / PC** layout switcher and **Light / Dark** mode toggle.

## Tech Stack
- **Frontend:** React 18, Vite, Tailwind CSS, Lucide Icons
- **Voice & Audio:** Web `MediaRecorder`, Web `SpeechRecognition`, Web `SpeechSynthesis`
- **AI (Optional Live Mode):** Google Gemini (`gemini-3-flash-preview`)
- **Containerization:** Docker & Docker Compose (Node 20 Alpine, exposed on port `3000`)
