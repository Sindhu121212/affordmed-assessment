const Log = require("./logging-middleware/logger");

const TOKEN = "paste_access_token_here";

Log(
  "backend",
  "error",
  "handler",
  "received string, expected bool",
  TOKEN
);