// Demo mode = a production build with no backend configured (the Vercel demo):
// every /api request is answered inside the browser by src/demo/mockApi.js.
// Locally (npm run dev) this is false, so the real backend is used as before.
// Set VITE_API_URL on Vercel to point at a real backend and demo mode turns off.
export const DEMO_MODE = Boolean(import.meta.env.PROD && !import.meta.env.VITE_API_URL)
