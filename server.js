import express from "express";
import fs from "fs";
import path from "path";

const app = express();
const PORT = process.env.PORT || 3000;
const __dirname = path.resolve();
const filePath = path.join(__dirname, "typedData.txt");

if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, "");
}

app.use(express.text());

app.post("/keystroke", (req, res) => {
  fs.appendFileSync(filePath, req.body || "");
  res.send("ok");
});

app.get("/data", (req, res) => {
  const data = fs.readFileSync(filePath, "utf-8");
  res.send(data);
});

app.listen(PORT, () => console.log(`Server running on ${PORT}`));
