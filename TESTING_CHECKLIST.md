# KRAMI Manual Testing Checklist

## 1. Voice Input & Output (Telugu, Tenglish, English)
- [ ] **Telugu (`తెలుగు`)**: Select `తెలుగు`, tap Mic, speak *"నాకు రెండు నెలల జీతం రాలేదు"* -> verify transcript, reply text, and Telugu audio playback.
- [ ] **Tenglish**: Select `తెలుగు` or `English`, speak or type *"Naaku 2 nelalu salary raaledu, Guntur lo"* -> verify KRAMI understands and replies naturally.
- [ ] **English**: Select `English`, speak or type *"My company has not paid my salary for two months"* -> verify **Labour Department / Wage Complaint** is chosen with explanation.
- [ ] **Barge-in & Controls**: While KRAMI is speaking, start speaking or tap **Stop** -> playback stops immediately. Test **Mute**, **Unmute**, and **Replay**.
- [ ] **Phone / Mic Denied Fallback**: Deny microphone permission -> verify clear notice appears and text input remains usable.

## 2. Emergency Safety Override
- [ ] Send *"Boiler pressure high and smoke coming out"* -> verify **112 / 101 / 108** safety instructions appear immediately before any form questions, with NO boiler repair instructions.
- [ ] Enter Factory Name & Location -> verify urgent report saves (`KR-YYYYMMDD-XXXXXX`, `urgency: urgent`) and displays **DEMO ALERT — NOT A GOVERNMENT NOTIFICATION**.

## 3. Screen Sharing (Module 6 — Laptop Chrome & Real Phone Fallback)
- [ ] **Consent**: Confirm **Start Screen Share** is disabled until the consent checkbox is checked.
- [ ] **Allow**: Check consent, click **Start Screen Share**, choose a browser tab in Chrome -> verify live preview appears and **Guide Next Step** returns plain-language guidance without asking for passwords/OTPs.
- [ ] **Pause**: Click **Pause** -> verify preview shows *"Screen Share Paused (Safe for OTP / Password Entry)"* and **Guide Next Step** is disabled while paused.
- [ ] **Stop**: Click **Stop** (or Chrome's "Stop sharing" bar) -> verify stream stops cleanly and UI returns to idle.
- [ ] **Deny**: Click **Start Screen Share** and click Cancel/Deny -> verify friendly message appears and the **Portal Filing Checklist** + **Screenshot Fallback** remain usable.
- [ ] **Real Phone Fallback**: Open the HTTPS URL on a phone browser -> tap **Start Screen Share** (or use **Screenshot Fallback** + **Portal Filing Checklist**) and verify **Record Acknowledgement Number** saves and opens **Track**.

## 4. Privacy & Delete My Data
- [ ] Click **Delete My Data** in the bottom privacy card -> verify all session complaints are deleted and UI resets cleanly.
