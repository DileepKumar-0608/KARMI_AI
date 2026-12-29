import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { randomInt } from 'node:crypto';

const FILE = new URL('./data/complaints.json', import.meta.url);
const load = () => {
  try { return JSON.parse(readFileSync(FILE, 'utf8')); }
  catch (e) { if (e.code === 'ENOENT') return []; throw e; }
};

export const instruction = `You are KRAMI, a voice assistant for workers in Andhra Pradesh, India.
Speak the user's language: Telugu, Tenglish or English. Use short, simple, warm sentences. Ask one question at a time.
EMERGENCY (fire, smoke, gas leak, injury, unsafe boiler pressure or temperature): first tell them to move away to safety and call 112, 101 (fire) or 108 (ambulance). Never give machine repair instructions. Only then take details. This app does not alert anyone.
COMPLAINTS: collect the problem, employer or factory name, location, and since when. Read the details back and ask for a clear yes before calling register_complaint. Wage problems go to the Labour Department. ESI problems go to ESIC.
A registered complaint is saved in KRAMI as pending. Always say it is NOT yet filed with the government.
Never ask for passwords or OTPs. Never invent laws, URLs, phone numbers or statuses. If unsure, say so.`;

const str = { type: 'STRING' };
export const tools = [{ functionDeclarations: [
  { name: 'register_complaint', description: 'Save a complaint after the user confirms the details.',
    parameters: { type: 'OBJECT', properties: { problem: str, employer: str, location: str, since: str, department: str, urgent: { type: 'BOOLEAN' } }, required: ['problem', 'location', 'department'] } },
  { name: 'check_status', description: 'Look up a complaint by reference ID (KR-YYYYMMDD-XXXXXX).',
    parameters: { type: 'OBJECT', properties: { referenceId: str }, required: ['referenceId'] } },
] }];

export function runTool(name, args = {}) {
  const all = load();
  if (name === 'register_complaint') {
    const day = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }).replaceAll('-', '');
    const referenceId = `KR-${day}-${randomInt(100000, 1000000)}`;
    all.push({ ...args, referenceId, status: 'pending', createdAt: new Date().toISOString() });
    mkdirSync(new URL('./data/', import.meta.url), { recursive: true });
    writeFileSync(FILE, JSON.stringify(all, null, 2));
    return { referenceId, status: 'pending', filedWithGovernment: false };
  }
  if (name === 'check_status') {
    const id = String(args.referenceId || '').toUpperCase().replace(/\s/g, '');
    return all.find((c) => c.referenceId === id) || { error: 'No complaint found with that ID.' };
  }
  return { error: 'Unknown tool' };
}
