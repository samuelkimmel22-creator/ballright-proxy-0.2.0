# BallRight Proxy 2.0

A password-protected entertainment portal with official app links, web search shortcuts, and four built-in mini-games.

## Render deployment
- Root Directory: leave blank
- Build Command: `npm install`
- Start Command: `npm start`
- Add environment variables (do not put secrets in GitHub):
  - `BALLRIGHT_PASSWORD`: choose a private password
  - `SESSION_SECRET`: a long random secret string

The password is checked on the server and never stored in the browser code. Use a unique password; do not reuse an important account password.

Apps open in new browser tabs. This is a portal, not a universal browser/proxy. Sites may restrict embedding, login, playback, or games. Search opens results in a new tab. Mini-games run locally on this page.
