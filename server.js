import express from "express";
import cors from "cors";
const app = express();
app.use(cors({
  origin: "https://alalani-school.github.io"
}));
app.use(express.json());
app.post("/submit", (req, res) => {
  console.log("POST received:", req.body);
  res.json({
    ok: true,
    received: req.body
  });
});
app.get("/", (req, res) => {
  res.send("Render backend is alive");
});
app.listen(process.env.PORT || 3000);
