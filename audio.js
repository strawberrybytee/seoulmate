import { state } from "./state.js";

let audioCtx = null;

function getAudioContext() {
  if (!state.settings.soundEnabled) return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playUiTap() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(620, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.06);

  gain.gain.setValueAtTime(0.05, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.07);
}

/**
 * AI Voice API Hook
 * Connect a backend endpoint (e.g., /api/voice) that calls ElevenLabs or OpenAI TTS.
 * Does not synthesize fake voice lines locally.
 */
export async function requestCharacterVoiceLine({ text, voicePersonality = "warm-seoul", backendUrl = "" }) {
  if (!state.settings.voiceEnabled) {
    return { ok: false, reason: "AI Voice is turned off in Settings." };
  }
  if (!backendUrl) {
    return {
      ok: false,
      reason: "AI Voice backend endpoint not configured yet. Add a secure server route before enabling live voice."
    };
  }

  try {
    const res = await fetch(backendUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, personality: voicePersonality })
    });
    if (!res.ok) {
      return { ok: false, reason: `Voice service returned status ${res.status}` };
    }
    const audioBlob = await res.blob();
    const audioUrl = URL.createObjectURL(audioBlob);
    const player = new Audio(audioUrl);
    await player.play();
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: err.message || "Voice request failed." };
  }
}