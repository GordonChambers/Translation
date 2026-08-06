/* Booth config — safe to commit. The OpenRouter key is encrypted here; the passphrase is not.
   Sealed with PBKDF2-SHA256 (1,000,000 rounds) + AES-256-GCM.
   Re-seal any time with seal.html. */
window.BOOTH_CONFIG = {
  vault: {
    "salt": "kOvNq2q8EwhLy/yXBG//Bg==",
    "iv": "wrW8/W6nnAbBi+XN",
    "iterations": 1000000,
    "data": "OCkbXaSNXIoNar9zXWkc6qm4AkksE+AmB96H3gAVFgkmP751YZVij/g+gkAeCtnNfdj7YyEW2eeeTJTKMMoE0hxbZiMDcxxqy7ndzsHRRjq6yNieoRI63AfI1IqN8Ed2PD2UXGDqdoP1yzk4a+1xq60xjgwMy0DNQ0I="
  },
  defaults: {
    engine: "oneshot",                       // oneshot | openrouter | elevenlabs | browser
    audioModel: "google/gemini-2.5-flash",
    trModel: "google/gemini-2.5-flash-lite",
    sttModel: "scribe_v1",
    src: "auto",
    tgt: "English",
    maxSec: "7",
    hangMs: "550",
    gate: "0.012"
  }
};
