# Train App — Handoff Document

*Created: 2026-12-16 (per project note, requested 2026-12-14)*

---

## Project Overview

**Train** is a PWA for Jonathan's Training Plan V2 (Sessions A/B/C) built for iPhone home-screen use, deployed to Cloudflare Pages via zip upload. Uses Firebase project `trainwithj` with Realtime Database (not Firestore) and email/password authentication.

---

## File Structure

train-app/
├── index.html        # Full app UI + JS (Firebase compat SDK)
├── sw.js             # Service worker (offline cache, train-v9)
├── manifest.webmanifest   # PWA manifest (standalone display)
├── database.rules.json    # Firebase RTDB security rules
├── icon-180.png      # Apple touch icon
├── icon-512.png      # PWA icon
└── fb/               # Firebase compat SDKs (app, auth, database)
---

## Firebase / RTDB Setup

### 1. Project: `trainwithj`
- Console: https://console.firebase.google.com/project/trainwithj
- Enable Authentication → Email/Password

### Optional social sign-in providers
The app supports Google, Apple, and Microsoft sign-in using mobile-friendly redirect flows. Enable each provider you want to offer in Firebase Authentication → Sign-in method.

- Google: choose a support email in the Firebase provider settings.
- Apple: configure the Apple Service ID, Team ID, Key ID, and private key in Firebase and register Firebase's displayed return URL with Apple.
- Microsoft: configure the Azure application client ID and secret in Firebase, and select the tenant behavior you want.
- Add the app's hosting domain under Firebase Authentication → Settings → Authorized domains. The sign-in redirect returns to this app domain.

Email/password remains available. If a provider is not enabled or the hosting domain is not authorized, the login screen displays a setup error.
- Create Realtime Database (asia-southeast1 region)

### 2. Database Rules (`database.rules.json`)
Already included. Deploys per-uid isolation:
```json
{
  "rules": {
    "users": {
      "$uid": {
        ".read": "auth != null && auth.uid === $uid",
        ".write": "auth != null && auth.uid === $uid"
      }
    }
  }
}
```

### 3. Config in index.html
Line 51 of index.html has the `FB` config object — replace `apiKey`/`messagingSenderId`/`appId` with your own web app config from Firebase Project Settings → Your apps → Web app.

---

## Data Model (RTDB)

/users/{uid}/
├── ex/{exId}/          # Exercise library (name, ty, note, eq, muscle, rep targets, cw, rg, ld, etc.)
├── rt/{sessionId}/     # Session routines (name, dw, ids[])
├── logs/{date_sessionId}/  # Daily session logs (sets, start/end times)
└── daily/{date}/       # Weight (w), sleep (sp), quality (sq), drinks (liq[]: label, ml, at)

Exercise type codes:
- `w` = warm-up + 2 sets
- `s` = 2 working sets
- `s3` = 3 working sets
- `s4` = 4 working sets
- `l` = left side first (one side at a time)
- `r` = right side first
- `la` = alternate, left first
- `ra` = alternate, right first

---

## Features Implemented (current state)

| Feature | Status | Notes |
|---------|--------|-------|
| Firebase Auth email/password | ✅ | trainwithj project |
| RTDB sync with offline localStorage cache | ✅ | cm_c localStorage backup |
| Sessions A/B/C (hack squat focus) | ✅ | Pre-seeded library |
| Exercise logging (kg / reps / TUT s) | ✅ | Per set |
| Left/right set order (la/ra/l/r/ty flip) | ✅ | `flip()` swaps side order |
| TUT Timer with tempo cues | ✅ | 5-2-5 default, voice/beep/counts |
| Zone chime + over-range buzz | ✅ | Bright double chime at range, low sawtooth buzz over |
| Weight + daily % change | ✅ | vs previous logged weight |
| Sleep tracking (hrs + quality enum) | ✅ | Low/Below avg/Avg/Above avg/High |
| Liquid intake presets + custom ml logging | ✅ | Coffee 250 ml, soda 330 ml, bottle 500 ml, editable large bottle (default 1500 ml); daily totals and removable entries |
| Multi-select exercise library | ✅ | Search; equipment and body-part filters; bulk add; 1–4 or custom set counts; warm-up, side order, and drop-set options |
| Rep cues | ✅ | Per-exercise or batch no cue, rep target presets/custom reps, or preset/custom ranges |
| Dashboard widgets and rules | ✅ | Main-plan control row; one-row Session A/B/C choices; one-save weight/sleep/quality check-in; square metric charts; editable widgets and rules |
| Exercise and body history (newest first) | ✅ | Workouts, exercise logs, weight, sleep, ratings, and water intake; metric charts appear first in History |
| Copy log per day | ✅ | `copyLog()` → clipboard |
| Import weights from previous day/session | ✅ | `impK()`/`impS()` — skips done sets |
| Prefilled weights from last session | ✅ | `pfill()` on exercise entry |
| Copy set weight to later working sets | ✅ | `up()` propagates weight forward |
| Monthly summary (volume, PRs, body weight) | ✅ | vs last month |
| iPhone home-screen PWA | ✅ | manifest + sw.js + standalone CSS |
| Safe-area insets (notch/home indicator) | ✅ | env() padding |
| Wake lock (screen stays on during timer) | ✅ | navigator.wakeLock |
| 30-day comparison view | ✅ | last vs previous 30d |
| Monthly summary report | ✅ | workout days, PRs, volume |
| 30-day comparison view | ✅ | last vs previous 30d |

---

## Known Issues (from user feedback, to fix next)

1. **Sounds don't work sometimes inside exercise** — AudioContext can suspend; needs manual "wake up" button + more reliable `aud()` calls.
2. **Import delays (sometimes ~3 minutes)** — RTDB reads can be slow; add loading indicator / timeout handling.
3. **Rest timer stops when app closes** — Rest time (`LE`) should persist across pagehide; verify `pagehide` flush saves it.
4. **Show previous best on exercises screen** — Currently shows last log, not previous best per set position.
5. **Add PR on countdown screen** — Timer screen should display current PR info.
6. **Button colors for recognition** — Different actions should use different colors.

---

## Deploy Options

### Cloudflare Pages (zip upload)
```bash
cd train-app && zip -r ../train-app.zip . -x "*.DS_Store"
```
Upload `train-app.zip` to Cloudflare Pages → Create project → Upload assets. No build step.

### GitHub Pages
1. Push `train-app/` contents to a GitHub repo.
2. Enable GitHub Pages (Settings → Pages → deploy from branch `main`, folder `/`).
3. Or use GitHub Actions workflow (see README.md).
4. Ensure Firebase `FB.config` in index.html authorizes your GitHub Pages domain.

### iPhone home-screen install
Open in Safari → Share → Add to Home Screen. App runs full-screen standalone. Web Audio API sounds play over silent mode/headphones.

---

## Next Steps (priority order from user feedback)

1. Add manual "wake up sound" button + fix AudioContext reliability
2. Show previous best on exercises screen
3. Add PR display on timer countdown screen
4. Fix import delays / add loading state
5. Differentiated button colors
6. GitHub Pages deploy workflow

---

## Contact / Context

- Related project: `[[carnivore-muscle-coaching]]`
- Firebase region: asia-southeast1
- Next edits discussed after handoff (2026-12-14 request)

*End of Handoff Document*
## Open requests (1 Jan 2027). Apply to claude-batch2, final-best and live (live: no food tracker or phone import)
Rule for new features: own tab if it is a daily activity; Home widget is optional (show/hide, reorder); settings collapsed; mobile first; Back returns to the screen you came from.
- [x] Rest timer keeps counting after leaving the app
- [x] Monthly summary: no arrow, Back returns to it; Progress tabs on two lines
- [ ] Calendar month review: circled workout days, rest days (Hevy style)
- [ ] Food: own tab, small Take photo button, optional and movable Home widget
- [ ] Home widget settings: collapse gear and Import from phone
- [ ] History exercises: A-Z, filters by body part and equipment
- [ ] Body: history above charts
- [ ] Settings: Check connection button like live/final-best
- [ ] claude-batch2 not loading on phone (test with/without VPN)
