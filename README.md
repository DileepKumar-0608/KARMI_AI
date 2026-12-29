# KRAMI

> **Your Voice. Your Rights. Your Action.**

AI-Powered Worker Grievance Assistant for workers in Andhra Pradesh, India.

## Project Structure

```text
KARMI_PROTOTYPE/
├── .env.example              # Environment variable template (backend & frontend)
├── package.json              # Convenience root scripts
├── shared/                   # Shared data model & constants (collection: "complaints")
│   └── types/
│       └── complaint.ts
├── server/                   # Node.js + Express backend (Gemini API key stays here)
│   └── src/
│       ├── index.js          # Express entry point + GET /api/health
│       ├── config/           # Env & SDK configuration
│       └── modules/          # Isolated feature modules (each with clear interface)
│           ├── 01-voice/     # Voice transcription & speech handling
│           ├── 02-extract/   # Structured complaint extraction (Gemini)
│           ├── 03-translate/ # Bilingual summary (English / Telugu)
│           ├── 04-complaints/# Firestore CRUD for "complaints"
│           ├── 05-guidance/  # Verified AP department routing info (no invented URLs/laws)
│           └── 06-screen-share/ # Website navigation with screen sharing (MUST-HAVE)
└── client/                   # React + Vite + Tailwind mobile-first frontend
    └── src/
        ├── App.tsx
        ├── components/       # UI shell components
        └── modules/          # Isolated frontend module folders (mirrors server)
```

## Rules for Every Module

- The Gemini API key stays on the backend only (`server/.env`).
- Never ask for portal passwords or OTPs.
- Never invent laws, URLs, phone numbers, or complaint statuses.
- Each module lives in its own folder with a clear interface.
- Website navigation with screen sharing (Module 6) is a must-have feature.

## Complaint Status Meaning

- `draft`: Being composed or edited before confirmation.
- `pending`: Confirmed in KRAMI, **not yet filed** with a government portal.
- `submitted`: User reports filing it (optionally with `govAckNumber`).
- `resolved`: Updated by admin or user.
