import express from "express";
import cors from "cors";
import contentRoutes from "./routes/content.routes";

const app = express();

app.use(cors());
app.use(express.json());

// ROTA REGISTRADA AQUI
app.use("/api/contents", contentRoutes);

app.get("/health", (req, res) => {
  res.send("OK");
});

export default app;
