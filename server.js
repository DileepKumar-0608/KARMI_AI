import { existsSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import { WebSocketServer } from 'ws';
import { GoogleGenAI } from '@google/genai';
import { instruction, tools, runTool } from './agent.js';

const envPath = fileURLToPath(new URL('./.env', import.meta.url));
dotenv.config({ path: envPath });

// First run: ask for the key in the terminal and save it locally.
if (!process.env.GEMINI_API_KEY) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const key = (await rl.question('Paste your Gemini API key and press Enter: ')).trim();
  rl.close();
  if (!key) process.exit(1);
  process.env.GEMINI_API_KEY = key;
  if (!existsSync(envPath)) writeFileSync(envPath, `GEMINI_API_KEY=${key}\n`);
  else console.log('Key used for this run only. Add it to .env to keep it.');
}

const PORT = Number(process.env.PORT) || 5050;
const model = process.env.GEMINI_MODEL_LIVE || 'gemini-4-live';
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY, httpOptions: { apiVersion: 'v1beta' } });
const app = express();
app.use(express.static(fileURLToPath(new URL('./public', import.meta.url))));
const server = app.listen(PORT, '127.0.0.1', () => console.log(`Open http://localhost:${PORT}  (model: ${model})`));
const origins = [`http://localhost:${PORT}`, `http://127.0.0.1:${PORT}`];
const wss = new WebSocketServer({ server, path: '/live', verifyClient: ({ origin }) => origins.includes(origin) });

wss.on('connection', async (client) => {
  const send = (msg) => client.readyState === 1 && client.send(JSON.stringify(msg));
  let session;
  client.on('message', (data) => session?.sendRealtimeInput({ audio: { data: data.toString(), mimeType: 'audio/pcm;rate=16000' } }));
  client.on('close', () => session?.close());
  try {
    session = await ai.live.connect({
      model,
      config: {
        responseModalities: ['AUDIO'],
        thinkingConfig: { thinkingLevel: 'MINIMAL' },
        systemInstruction: { parts: [{ text: instruction }] },
        tools,
        inputAudioTranscription: {},
        outputAudioTranscription: {},
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: process.env.GEMINI_LIVE_VOICE || 'Fola' } } },
      },
      callbacks: {
        onmessage: (m) => {
          const sc = m.serverContent;
          if (sc?.interrupted) send({ type: 'interrupted' });
          for (const p of sc?.modelTurn?.parts ?? []) {
            if (p.inlineData?.data && (!p.inlineData.mimeType || p.inlineData.mimeType.startsWith('audio/'))) {
              send({ type: 'audio', data: p.inlineData.data, mimeType: p.inlineData.mimeType || 'audio/pcm;rate=24000' });
            }
          }
          if (sc?.inputTranscription?.text) send({ type: 'text', who: 'You', text: sc.inputTranscription.text });
          if (sc?.outputTranscription?.text) send({ type: 'text', who: 'KRAMI', text: sc.outputTranscription.text });
          if (m.toolCall) {
            const functionResponses = m.toolCall.functionCalls.map(({ id, name, args }) => {
              let response;
              try { response = runTool(name, args); }
              catch (e) { console.error(e); response = { error: 'Could not save or read the complaint.' }; }
              if (response.referenceId) send({ type: 'ref', id: response.referenceId });
              return { id, name, response };
            });
            session.sendToolResponse({ functionResponses });
          }
        },
        onerror: (e) => { console.error(e.message); send({ type: 'error', text: e.message }); },
        onclose: (e) => { if (e.reason) send({ type: 'error', text: e.reason }); client.close(); },
      },
    });
    if (client.readyState !== 1) return session.close();
    send({ type: 'ready' });
  } catch (e) {
    console.error(e.message);
    send({ type: 'error', text: 'Could not connect. Check the API key and model name.' });
    client.close();
  }
});
