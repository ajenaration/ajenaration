# Atom deployment checklist

## Before deploying

- [ ] Configure the `ANTHROPIC_API_KEY` Firebase Functions secret:
  ```bash
  firebase functions:secrets:set ANTHROPIC_API_KEY
  ```
- [ ] Build the frontend:
  ```bash
  npm run build
  ```

## Deploy and verify

- [ ] Deploy Hosting and Functions:
  ```bash
  firebase deploy
  ```
- [ ] Open `https://ajenaration.com/atom`.
- [ ] Confirm the initial atom particle form renders.
- [ ] Use **MORPH + GENERATE INSIGHT** to test shape transitions and the Claude
  response.
- [ ] Confirm the Atom project card opens the interactive demo.

The Anthropic API key must remain a Firebase Functions secret. Never add it to
the frontend bundle or commit it.
