// server.js: sirve el front y reenvía al Apps Script (evita CORS)
const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());

// Servir archivos estáticos
app.use(express.static(path.join(__dirname, "public")));

// URL de tu Apps Script Web App
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbziC2UNn4HutZX3jYQ_pN7VSOonyS28j5ignRsSJkUYTNyUgwelTKQFuyG7O-fcpH_dIg/exec";

// Proxy: frontend -> /turno -> Apps Script
app.post("/turno", async (req, res) => {
  try {
    const r = await fetch(SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    const text = await r.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = { ok: r.ok, raw: text };
    }

    res.status(r.ok ? 200 : 502).json(data);
  } catch (err) {
    res.status(500).json({ ok: false, error: String(err) });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Servidor activo en puerto", PORT));
