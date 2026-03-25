# DEXD Quick Deploy Checklist

## Pre-Deployment

- [ ] Add Anthropic API key to Firebase environment:
  ```bash
  firebase functions:config:set anthropic.key="your-api-key-here"
  ```

- [ ] Install root dependencies:
  ```bash
  npm install
  ```

- [ ] Install functions dependencies:
  ```bash
  cd functions && npm install && cd ..
  ```

## Build & Deploy

- [ ] Build React app:
  ```bash
  npm run build
  ```

- [ ] Deploy to Firebase:
  ```bash
  firebase deploy
  ```

## Post-Deployment Testing

- [ ] Visit `ajenaration.com/dexd` in browser
- [ ] Click "DESTROY" button
- [ ] Verify rxzz generates and displays
- [ ] Check browser console for errors
- [ ] Test navigation: click particles morph through states

## If Issues Occur

### Function not found error
```bash
firebase deploy --only functions
```

### API key not working
```bash
firebase functions:config:get anthropic.key
# Should return your API key
```

### Clear build cache
```bash
rm -rf dist node_modules/.vite
npm run build
```

### Check Firebase Logs
```bash
firebase functions:log
```

## Environment Variables Set in Firebase

- `ANTHROPIC_API_KEY` - Your Anthropic API key (kept secure server-side)

---

**That's it!** Your DEXD experience will be live at `ajenaration.com/dexd` 🚀
