const { onRequest } = require("firebase-functions/v2/https");
const app = require("./server");
const { generateRxzz, preGeneratedRxzz } = require("./rxzz");

// Export main app
exports.app = onRequest({ region: "us-east1" }, app);

// Export DEXD rxzz generation functions
exports.api = onRequest({ region: "us-east1" }, async (req, res) => {
  // Route /api/* requests to appropriate handlers
  if (req.path.startsWith("/generate-rxzz")) {
    await generateRxzz(req, res);
  } else if (req.path.startsWith("/pregenerated-rxzz")) {
    await preGeneratedRxzz(req, res);
  } else {
    // Route everything else to the Express app
    app(req, res);
  }
});
