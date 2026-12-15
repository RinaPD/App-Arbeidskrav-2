import express from "express";
import cors from "cors";
import hytterRouter from "./routes/hytter.js";

const app = express();
const port = 3030;

app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173"
}));

app.get("/", (req, res) => {
  res.send("Tjeneren fungerer yohoooo!");
});

app.use("/hytter", hytterRouter);

app.listen(port, () => {
  console.log(`Tjeneren kjører på http://localhost:${port}`);
});