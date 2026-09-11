# Mindsync — End-to-End Hackathon Build v0.2

Mindsync is a **low-friction mental wellness monitoring and early-risk recognition platform** built around a patient mobile app, doctor web console, simulated wearable, shared demo backend, wellness-pattern engine, consultations, support flows, and future BLE readiness.

The product is intentionally **non-diagnostic**. It surfaces changes against a personal baseline and encourages reflection / professional review rather than claiming to detect a mental-health condition.

## Included

### Patient mobile app — Expo Go
- Expo Router navigation
- Light + dark mode with persisted preference
- Visual-first Today dashboard
- Simulated HR / resting HR / HRV / SpO₂ / sleep / steps
- Personal-baseline comparison
- Transparent wellness-pattern score
- Mood check-in
- 7-day insights
- Animated 4–4–6 breathing exercise with haptics
- Care / appointment UI
- Hosted Jitsi video consultation compatible with Expo Go
- Support / trusted-contact demo
- Sharing/privacy UI
- Band simulator with Balanced, Work stress, Poor sleep, Sustained decline, Recovery
- Optional sync with doctor dashboard through the built-in demo API

### Doctor web app — Next.js
- Light + dark mode
- Responsive clinician console
- Patient priority dashboard
- Live hackathon simulator
- Shared state with patient app
- Patient list and detail pages
- Baseline comparison
- Risk explanation
- 7-day trend
- Alerts
- Consultation notes
- Appointment list
- Hosted video consultation
- Settings / safety messaging

### Shared demo backend
The Next.js app also acts as a zero-setup hackathon backend:

```text
GET  /api/demo
POST /api/demo
```

Supported actions:
- setScenario
- setMood
- selectPatient
- bookAppointment
- setAppointmentStatus
- addNote
- reviewAlert
- reset

State is persisted locally in:

```text
apps/web/.demo-data/state.json
```

This means the web simulator can change Priya's wearable state and the Expo app can display the same state on a real phone.

### Production-ready backend foundation
`supabase/migrations/001_initial_schema.sql` includes:
- patient / doctor / admin profiles
- doctor-patient relationships
- device records
- sensor readings
- personal baselines
- mood entries
- wellness scores
- sharing permissions
- emergency contacts
- appointments
- consultation notes
- alerts
- RLS policies
- Realtime publication setup

The bundled demo backend is for the hackathon. Supabase is the intended deployment backend once a project URL and keys are available.

---

# Architecture

```text
                    VIRTUAL BAND SIMULATOR
                             │
                             ▼
                  SHARED DEMO API / SUPABASE
                             │
                   ┌─────────┴─────────┐
                   │                   │
                   ▼                   ▼
             PATIENT MOBILE       DOCTOR WEB
                Expo Go             Next.js
                   │                   │
        Mood / breathing /       Patient monitor /
        care / consultation      alerts / notes
                   │                   │
                   └─────────┬─────────┘
                             ▼
                       VIDEO ROOM
                         Jitsi
```

The sensor source is abstracted conceptually so the simulator can later be replaced with a BLE provider without rewriting the product screens or wellness engine.

---

# Quick start

## 1. Prerequisites
- Node.js 22.13+
- npm
- Expo Go installed on the phone
- Phone and laptop on the same Wi-Fi network for cross-device demo sync

## 2. Install

```bash
npm install
```

Then align Expo-managed native dependencies:

```bash
cd apps/mobile
npx expo install --fix
cd ../..
```

## 3. Start doctor web + shared demo API

```bash
npm run web -- --hostname 0.0.0.0
```

Open on the laptop:

```text
http://localhost:3000
```

Find the laptop's LAN IP, for example:

```text
192.168.1.24
```

Test from the phone browser:

```text
http://192.168.1.24:3000/api/demo
```

You should see JSON.

## 4. Connect the Expo app to the same backend

Create:

```text
apps/mobile/.env
```

with:

```bash
EXPO_PUBLIC_API_BASE_URL=http://192.168.1.24:3000
EXPO_PUBLIC_VIDEO_BASE_URL=https://meet.jit.si
```

Use the actual LAN IP of the computer.

Then run:

```bash
npm run mobile
```

Scan the QR code with Expo Go.

Now:

```text
Doctor Web → Band simulator → Sustained decline
```

will be reflected in:

```text
Patient Expo app → Today / Insights / Profile
```

within about 2.5 seconds.

If `EXPO_PUBLIC_API_BASE_URL` is not configured, the mobile app automatically continues in local demo mode.

---

# Hackathon demo flow

1. Open doctor dashboard on laptop.
2. Open Expo app on patient phone.
3. Show Priya in a Balanced state.
4. Change doctor simulator to Work Stress / Poor Sleep.
5. Show live changes on the patient's phone.
6. Change mood from Calm to Stressed / Low on the phone.
7. Show the wellness pattern score and explanations changing.
8. Switch to Sustained Decline.
9. Open Priya in doctor console and review baseline deviations.
10. Add a consultation note.
11. Open the shared video room from the doctor portal.
12. On the phone, open Care → Join video consultation.
13. Doctor and patient join the same Jitsi room.
14. End by showing Recovery in the simulator.

---

# Wellness pattern engine

The engine currently considers:

```text
HRV deviation                 22%
Resting HR deviation          16%
Sleep deviation               22%
Activity deviation            12%
Self-reported mood            28%
```

Output:

```text
0–25    Stable
26–50   Watch
51–75   Elevated
76–100  Urgent review
```

The thresholds are **demo logic, not clinically validated diagnostic thresholds**.

---

# Video consultation

The MVP uses a hosted Jitsi room. This is intentional because native WebRTC SDKs can require native modules that are not available in standard Expo Go.

Current default room for Priya:

```text
https://meet.jit.si/mindsync-priya-shah-demo
```

For production, replace the video provider or move to an Expo Development Build with a native video SDK.

---

# Light / dark mode

Both applications support light and dark themes.

Patient app:
- theme preference persists with AsyncStorage
- automatic first-run preference from system appearance

Doctor web:
- theme toggle in the top bar
- CSS token system covers the complete console

---

# Future wearable integration

Do **not** wire screens directly to BLE characteristics. The production adapter should follow a provider boundary such as:

```ts
interface HealthDataProvider {
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  getReading(): Promise<SensorReading>;
  subscribe(callback: (reading: SensorReading) => void): () => void;
}
```

Current:

```text
Simulator → HealthDataProvider → Product
```

Future:

```text
BLE Band → BLEHealthProvider → Product
```

A real BLE integration will typically require an Expo Development Build / EAS build instead of standard Expo Go.

---

# Supabase deployment

When ready for a hosted backend:

1. Create a Supabase project.
2. Apply `supabase/migrations/001_initial_schema.sql`.
3. Add mobile `.env` values:

```bash
EXPO_PUBLIC_SUPABASE_URL=...
EXPO_PUBLIC_SUPABASE_ANON_KEY=...
```

4. Add web `.env.local` values:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

The schema already contains the primary RLS model. Before production use, complete security review, clinical governance, consent requirements, notification infrastructure, audit logging, jurisdiction-specific emergency resources, and medical/regulatory review.

---

# Folder structure

```text
wellness-platform/
├── apps/
│   ├── mobile/                 Expo Go patient app
│   │   ├── app/
│   │   └── src/
│   └── web/                    Doctor console + demo API
│       ├── app/
│       ├── components/
│       └── lib/
├── packages/
│   └── core/                   Shared types + wellness engine
├── supabase/
│   └── migrations/
├── README.md
└── PROJECT_STATUS.md
```

---

# Important safety boundary

This prototype must be presented as:

**mental wellness monitoring + early pattern recognition + support routing**

not as:
- a depression detector
- a suicide predictor
- a replacement for a clinician
- an emergency monitoring device
- a clinically validated medical diagnosis system

Wearable measurements alone should never trigger irreversible emergency actions in this prototype.
