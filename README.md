# KRAMI speech-to-speech agent

Needs Node 20+ and Chrome.

    npm install
    npm start        # asks for your Gemini API key the first time

Then open http://localhost:5050

- The key is saved in `.env` on your computer. Never commit or share it.
- Default model is `gemini-4-live` (free tier). With a paid key you can set `GEMINI_MODEL_LIVE=gemini-live-1` in `.env`.
- Complaints are saved in `data/complaints.json`.
- Local demo only: the server accepts connections from this computer alone.

Try: "Naaku 2 nelalu salary raaledu, Guntur lo"
