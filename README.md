# Dre — SIE tutor prototype

Node 22 / Express / Vite / Nuance Live JavaScript SDK. Five original practice questions with deterministic server-side grading; live voice/video and transcript; no database. Spoken answers are discussion only: click an option to score. The app owns progression, not the AI. No external retrieval or official FINRA question bank. Not affiliated with FINRA.

## Render
1. Extract the ZIP into a new GitHub repository and push the files (not secrets).
2. In Render choose New > Blueprint and select the repository, or create a Node Web Service manually. Build: `npm install && npm run build`. Start: `npm start`. Health: `/health`.
3. Set `NUANCE_API_KEY` to your key, `DEMO_PASSWORD` to a strong private demo password. Optional `TUTOR_NAME=Dre`, `NUANCE_PERSONA_ID=sam`.
4. Deploy, open the assigned HTTPS URL, authenticate as `demo` with your demo password, then click Start live tutor and allow microphone access. Camera is disabled. Click answers, ask follow-ups out loud, finish the quiz, end session.

## Local
Copy `.env.example` to `.env`, fill secrets, run `npm install`, `npm run build`, then `node --env-file=.env server.js`. Open http://localhost:3000. Use Node 22+. Run `npm test` for question-data checks.

## Design and limitations
The browser receives only a short-lived Nuance session token. Live media connects through the vendor SDK, not through Render. Private HTTP Basic auth protects the demo and token mint endpoint. Five-second global mint throttle and requested 600-second maximum are prototype controls; not production quotas. Add individual accounts, distributed rate limits, privacy/retention review and usage monitoring before public launch. No persistent learner history. Quiz resets on refresh. Nuance may queue/reject or end a session based on capacity. The SDK version is currently configured as latest because the package registry was not verified; pin the installed version and commit the lockfile after a successful build. Live provider calls require your key and have not been tested here. 

Docs: https://docs.nuancelabs.ai/js-sdk ; https://docs.nuancelabs.ai/setup ; https://docs.nuancelabs.ai/personas ; https://docs.nuancelabs.ai/client-events
