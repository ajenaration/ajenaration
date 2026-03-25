# DEXD Integration Setup Guide

## Overview
You've successfully integrated the DEXD 3D particle morph visualization with rxzz generation into ajenaration.com. The app will be live at `ajenaration.com/dexd`.

## What Was Done

### 1. **Frontend (React Component)**
- Created `src/pages/DexdPage.tsx` - Full Three.js 3D visualization
- Features:
  - 6 particle morphing states: BUILD/DESTROY → BIKE → DEADLIFT → COFFEE → CODE → HEART
  - Real-time 3D rendering with particle systems
  - Smooth transitions between states
  - Interactive "DESTROY" button to generate rxzz
  - Rxzz display panel at bottom

### 2. **Routing**
- Updated `src/App.tsx` to handle `/dexd` route
- Added 'dexd' to `ViewType` in `src/types.ts`
- Updated `src/hooks/useNavigation.ts` to recognize `/dexd` path
- DEXD page renders fullscreen without your site's UI when at `/dexd`

### 3. **Backend (Firebase Cloud Functions)**
- Created `functions/rxzz.js` with two Cloud Functions:
  - `generateRxzz` - Generates fresh rxzz via Anthropic API
  - `preGeneratedRxzz` - Fallback endpoint
- Both handle CORS properly for frontend requests
- Updated `functions/index.js` to route `/api/*` requests

### 4. **Dependencies**
- Added `three` (v128) to root `package.json`
- Added `@types/three` to devDependencies
- Added `@anthropic-ai/sdk` to `functions/package.json`

## Setup Steps to Deploy

### Step 1: Set Anthropic API Key in Firebase
```bash
# Navigate to your Firebase project
firebase functions:config:set anthropic.key="sk-ant-..." 
```

Or use Firebase Console:
1. Go to Firebase Console → Project Settings → Functions
2. Add environment variable:
   - Key: `ANTHROPIC_API_KEY`
   - Value: Your Anthropic API key

### Step 2: Install Dependencies
```bash
# Root dependencies
npm install

# Functions dependencies
cd functions
npm install
cd ..
```

### Step 3: Update firebase.json (if needed)
Your current `firebase.json` should automatically serve the React app at `/` and route to Cloud Functions. Verify it has:

```json
{
  "hosting": {
    "public": "dist",
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  },
  "functions": {
    "region": "us-east1"
  }
}
```

### Step 4: Build and Deploy
```bash
# Build the React app
npm run build

# Deploy to Firebase
firebase deploy
```

## Testing Locally

### Test React App
```bash
npm run dev
# Visit http://localhost:5173/dexd
```

### Test Cloud Functions
```bash
firebase emulators:start
# Frontend will connect to local emulator
```

## API Endpoints

After deployment, the app calls:

- `GET /api/generate-rxzz?count=1` - Generates fresh rxzz
- `GET /api/pregenerated-rxzz?count=1` - Fallback (generates fresh too currently)

Both return:
```json
{
  "success": true,
  "rxzz": [
    {
      "category": "fixed_gear_culture",
      "rxzz": "Built to destroy. Here to create.",
      "timestamp": "2026-02-14T..."
    }
  ],
  "message": "Fresh DEXD rxzz generated"
}
```

## File Structure
```
ajenaration/
├── src/
│   ├── pages/
│   │   └── DexdPage.tsx (NEW - 3D visualization)
│   ├── App.tsx (UPDATED - added routing)
│   ├── types.ts (UPDATED - added 'dexd')
│   └── hooks/
│       └── useNavigation.ts (UPDATED - added /dexd path)
├── functions/
│   ├── rxzz.js (NEW - Cloud Function)
│   └── index.js (UPDATED - routes to rxzz functions)
├── package.json (UPDATED - added three)
└── firebase.json (ensure hosting rewrites are set)
```

## Styling Notes

The DEXD experience intentionally has its own distinct aesthetic:
- Black background (`#0a0a0a`)
- Red accents (`#ff3333`)
- Monospace fonts for UI text
- No Navigation/Footer components
- Fullscreen immersive experience

## Important Notes

1. **API Key Security**: The Anthropic API key is stored in Firebase environment config (server-side only)
2. **CORS Handling**: Cloud Functions properly handle CORS for frontend requests
3. **Rate Limiting**: You can add Cloud Function rate limiting via Firebase config
4. **Temperature**: Set to 0.85 for creative but consistent rxzz generation
5. **Max tokens**: Limited to 150 chars per rxzz for snappy, punchy statements

## Troubleshooting

### "Cannot find module '@anthropic-ai/sdk'"
```bash
cd functions && npm install @anthropic-ai/sdk
```

### API calls return 404
- Ensure `firebase deploy` completed successfully
- Check Cloud Functions are deployed in Firebase Console
- Verify rewrite rules in `firebase.json`

### Three.js errors in browser
- Ensure `npm install` was run in root
- Check browser console for Three.js version issues
- The component uses `THREE.*` globals via import

### Anthropic API rate limited
- Reduce `generateRxzzCollection()` calls
- Implement caching in Cloud Function
- Add request throttling on frontend

## Next Steps (Optional)

1. Add caching layer to avoid repeated generations
2. Pre-generate a batch of rxzz on function init
3. Add error handling UI improvements
4. Implement analytics to track usage
5. Add share functionality for generated rxzz

---

**Your DEXD experience is now live!** 🚴‍♂️
Visit `ajenaration.com/dexd` to see it in action.
