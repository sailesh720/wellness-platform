# Mindsync v0.2 — Build status

## Complete in source
- Expo Go patient application
- Doctor web application
- Shared light/dark design system
- Mood check-in
- Simulated wearable states
- Personal-baseline wellness engine
- Patient insights
- Breathing exercise
- Support/trusted-contact flow
- Appointments UI
- Shared hosted video consultation
- Doctor patient list
- Patient detail / risk explanation
- Doctor consultation notes
- Alerts and review action
- Shared local demo API
- Cross-device mobile ↔ doctor synchronization
- Persistent hackathon demo state
- Supabase schema + RLS foundation
- Future BLE architecture boundary

## External setup still required by whoever runs/deploys it
- npm dependency installation
- LAN API URL in the Expo `.env` for cross-device sync
- camera / microphone permissions requested by the hosted video provider
- optional Supabase project credentials for hosted persistence
- production notification provider if real SMS/push/email is required
- production medical, privacy, regulatory, and security review

## Demo readiness
The product can be demonstrated without Supabase. The Next.js web app is both the doctor console and local shared demo backend.
