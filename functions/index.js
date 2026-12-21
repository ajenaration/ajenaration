const { onRequest } = require("firebase-functions/v2/https");
const app = require("./server");
const { generateAtomInsight } = require("./atomContent");

// Export main app
exports.app = onRequest({ region: "us-east1" }, app);

exports.api = onRequest({
  region: "us-east1",
  secrets: ["ANTHROPIC_API_KEY"],
}, async (req, res) => {
  if (req.path.endsWith("/generate-atom-insight")) {
    await generateAtomInsight(req, res);
    return;
  }

  app(req, res);
});
