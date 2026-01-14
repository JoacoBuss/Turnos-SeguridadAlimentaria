# Turnos – Microemprendimientos (separado)

## Estructura
- public/index.html  → HTML
- public/data.js     → DATA (PRODUCTOS)
- public/app.js      → JS (lógica + submit)
- server.js          → Express + proxy a Apps Script (evita CORS)

## Backend Google (Apps Script)
Proxy configurado hacia:
https://script.google.com/macros/s/AKfycbziC2UNn4HutZX3jYQ_pN7VSOonyS28j5ignRsSJkUYTNyUgwelTKQFuyG7O-fcpH_dIg/exec

## Ejecutar
Requiere Node 18+ (por fetch nativo).

```bash
npm init -y
npm i express
node server.js
```

Abrí:
http://localhost:3000
