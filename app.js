const express = require("express");
const path = require("path");
const fs = require("fs");
const memberRoutes = require("./routes/memberRoutes");

const app = express();
const publicDirectory = __dirname;

app.use(express.json({ limit: "16kb" }));

app.get("/", (request, response) => {
  response.sendFile(path.join(publicDirectory, "index.html"));
});

app.get("/pdf/download", (request, response, next) => {
  const pdfDirectory = path.join(publicDirectory, "pdf");

  fs.readdir(pdfDirectory, (error, files) => {
    if (error) {
      return next(error);
    }

    const pdfFile = files.find((file) => path.extname(file).toLowerCase() === ".pdf");
    if (!pdfFile) {
      response.status(404).json({ ok: false, error: "No PDF found in the pdf directory" });
      return;
    }

    response.download(path.join(pdfDirectory, pdfFile));
  });
});

app.get(["/styles.css", "/script.js"], express.static(publicDirectory, {
  dotfiles: "deny",
  index: false,
}));

app.use("/api", memberRoutes);

app.use("/api", (request, response) => {
  response.status(404).json({ ok: false, error: "API endpoint not found" });
});

app.use((error, request, response, next) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    response.status(400).json({ ok: false, error: "Invalid JSON" });
    return;
  }

  if (error.type === "entity.too.large") {
    response.status(413).json({ ok: false, error: "Request is too large" });
    return;
  }

  console.error("Request failed:", error.message);
  response.status(500).json({ ok: false, error: "Internal server error" });
});

module.exports = app;
