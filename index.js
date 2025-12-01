import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.all("*", async (req, res) => {
  try {
    const response = await fetch("https://api.openai.com" + req.path, {
      method: req.method,
      headers: {
        "Authorization": req.headers.authorization,
        "Content-Type": "application/json"
      },
      body: req.method !== "GET" ? JSON.stringify(req.body) : undefined
    });

    const data = await response.text();
    res.status(response.status).send(data);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

app.listen(8080, () => console.log("Proxy running on port 8080"));
