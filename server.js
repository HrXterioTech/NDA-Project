require("dotenv").config();
const app = require("./app");
const PORT = Number(process.env.PORT) || 4173;

app.listen(PORT, "127.0.0.1", () => {
  console.log(`NDA page running at http://127.0.0.1:${PORT}`);
});