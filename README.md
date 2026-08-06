# Booth

Live speech in, translated text out, in about a second. A static page — no server, no build step.

Speech is cut into takes at natural pauses (16 kHz mono PCM, WAV-encoded in the browser), then handled one
of four ways:

| Engine | What happens | Round trips |
|---|---|---|
| `oneshot` | One OpenRouter call returns transcription **and** translation in a single stream | 1 |
| `openrouter` | An audio model transcribes, then a smaller model translates | 2 |
| `elevenlabs` | ElevenLabs Scribe transcribes, OpenRouter translates | 2 |
| `browser` | Web Speech API transcribes free and instantly, OpenRouter translates | 1 |

`oneshot` is the fastest and needs only an OpenRouter key. `elevenlabs` is the most accurate on hard audio.

## Files

```
index.html   the app
config.js    encrypted keys + your defaults — safe to commit
seal.html    local tool that produces config.js — run it, don't rely on it being private
README.md
```

## Publish it

The shipped `config.js` is already sealed: the OpenRouter key, passphrase `00100010`, 1,000,000 PBKDF2
rounds. Nothing to generate unless you want to change either.

1. Create a repo, commit `index.html`, `config.js`, `seal.html`, `README.md`, and push.
2. Repo → **Settings → Pages** → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`. Save.
   The page appears at `https://<user>.github.io/<repo>/` within a minute or two.
3. To change the key or passphrase, open `seal.html` locally, seal again, and overwrite `config.js`.
   Load the site as `index.html?v=2` afterwards, or hard-reload — Pages caches `config.js` for ten minutes.

A private repo does not help. Pages serves the site publicly whatever the repo's visibility, so `config.js`
is fetchable either way.

The microphone needs a secure origin. GitHub Pages is https, so it works; opening `index.html` from
`file://` works in Chrome too.

## What the passphrase does and does not do

It does: keep your keys out of plain sight, so a crawler, a search engine, or someone glancing at your repo
gets nothing usable.

It does not: make the keys safe. The ciphertext is public. Anyone can download it and grind passphrases
against it offline at whatever speed their hardware allows. 600,000 PBKDF2 rounds makes each guess cost
about a second of CPU, which defeats a word list but not a determined attacker with a weak target. So:

**With the passphrase set to `00100010`, the honest number is about two hours.** Eight digits is 100 million
candidates; a single high-end GPU grinds ~1,400 of these hashes a second, so the whole keyspace falls in an
afternoon, less on rented hardware. It stops scrapers and search engines. It does not stop anyone who
decides to try. That is a fine trade for a rate-limited key you're willing to burn — just don't extend the
same passphrase to anything you'd mind losing.

- Use five or more random words if you ever want the vault itself to be the defence.
- Put a hard credit limit on the OpenRouter key (openrouter.ai → Keys → limit).
- Treat the keys as burnable. Rotate on any doubt.
- After unlocking, keys stay in memory only. A reload asks again.

If you'd rather not publish keys at all: leave `vault: null` and use the **Use my own keys instead** link on
the lock screen — each visitor pastes their own key into Settings, and nothing sensitive is in the repo.

## Tuning

In Settings, or as `defaults` in `config.js`:

- **Longest take** — hard ceiling on a take. Lower cuts lag, raises the chance of clipping a sentence.
- **Cut after silence** — how long a pause has to be to end a take. 400–700 ms suits normal speech.
- **Speech gate** — RMS threshold. Raise it in a noisy room, lower it for a quiet talker. The meter under
  the top bar shows live level.

Model slugs come straight from openrouter.ai — paste any current one. Audio models only accept `wav` and
`mp3` through OpenRouter, which is why the page encodes WAV itself.

## Known edges

- ElevenLabs must return permissive CORS headers for the browser call to work. If a red row shows a CORS or
  network failure, that call needs a small proxy; the OpenRouter engines don't.
- `ScriptProcessorNode` is deprecated but still the most portable way to get raw PCM. It works everywhere
  today.
- Long files are split into 45-second pieces and run three at a time, so results stream in rather than
  arriving all at once.
