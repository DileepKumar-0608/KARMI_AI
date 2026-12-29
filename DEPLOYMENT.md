# KRAMI HTTPS Deployment Guide

Both the frontend and backend **must** be served over **HTTPS** in production so microphone (`getUserMedia`) and screen sharing (`getDisplayMedia`) work on laptops and mobile phones.

## Option A: Google Cloud Run (Backend) + Firebase Hosting (Frontend) — Recommended

### 1. Environment Variables
**Backend (Cloud Run env vars — NEVER expose to frontend):**
- `PORT=8080`
- `CORS_ORIGIN=https://<your-firebase-project>.web.app`
- `GEMINI_API_KEY=<your_key>`
- `GEMINI_MODEL_FAST=gemini-3.5-flash-lite`
- `GEMINI_MODEL_SMART=gemini-4-hydrogen`
- `GEMINI_MODEL_EMBED=gemini-embedding-2`
- `GEMINI_MODEL_TTS=gemini-3.8-flash-lite-tts`
- `GEMINI_MODEL_LIVE=gemini-live-1`
- `GEMINI_TTS_VOICE=Kore`
- `GEMINI_CUSTOM_VOICE_ID=<optional>`
- `GEMINI_LIVE_VOICE=Fola`
- `FIREBASE_PROJECT_ID=<your_firebase_project_id>`
- `FIREBASE_CLIENT_EMAIL=<service_account_email>`
- `FIREBASE_PRIVATE_KEY=<service_account_private_key>`
- `ADMIN_DEMO_PIN=<strong_admin_passcode>`
- `EMERGENCY_DEMO_RECIPIENT_NAME=Team Safety Demo`
- `EMERGENCY_DEMO_RECIPIENT_EMAIL=<team_email>`
- `EMERGENCY_DEMO_RECIPIENT_PHONE=<team_phone>`
- `WHATSAPP_PROVIDER=cloud` (or `twilio`)
- `WHATSAPP_PHONE_NUMBER_ID=<optional>`
- `WHATSAPP_ACCESS_TOKEN=<optional>`

**Frontend (`client/.env.production` — public `VITE_` keys only):**
- `VITE_API_BASE_URL=https://<your-cloud-run-service-url>`
- `VITE_FIREBASE_API_KEY=...`
- `VITE_FIREBASE_AUTH_DOMAIN=...`
- `VITE_FIREBASE_PROJECT_ID=...`
- `VITE_FIREBASE_STORAGE_BUCKET=...`
- `VITE_FIREBASE_MESSAGING_SENDER_ID=...`
- `VITE_FIREBASE_APP_ID=...`

### 2. Deploy Backend to Cloud Run
From the repository root:
```bash
gcloud run deploy krami-api \
  --source . \
  --dockerfile server/Dockerfile \
  --region asia-south1 \
  --allow-unauthenticated
```
Copy the printed `https://krami-api-...run.app` URL into `client/.env.production` as `VITE_API_BASE_URL`.

### 3. Deploy Firestore Rules & Frontend to Firebase Hosting
```bash
npm --prefix client run build
firebase deploy --only firestore:rules,hosting
```

### 4. Seed Demo Data (Optional)
```bash
npm --prefix server run seed
```

---

## Option B: Free-Tier Alternative (Render / Railway + Vercel)
1. **Backend (Render Web Service)**: Connect repo, set root directory to `server`, build command `npm install`, start command `node src/index.js`, and add the backend environment variables above.
2. **Frontend (Vercel)**: Connect repo, set root directory to `client`, build command `npm run build`, output directory `dist`, and set `VITE_API_BASE_URL` to your Render `https://...onrender.com` URL.
3. **Real Phone Testing**: Open the deployed `https://...` URL on your phone in Chrome/Safari to test microphone permission, text fallback, and the Screen Guide's **Screenshot Fallback + Portal Filing Checklist**.
