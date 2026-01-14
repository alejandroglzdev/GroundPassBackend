const express = require("express");
const cors = require("cors");
const fs = require("fs");

const path = require('path');
const app = express();
const PORT = 3000;

app.use(cors());

// Cargar JSONs en memoria
const searchData = JSON.parse(fs.readFileSync("./data/satelliteSearch.json"));
const satellitesData = JSON.parse(fs.readFileSync("./data/satelliteInfo.json"));

// Endpoint de búsqueda
app.get("/satelliteSearch", (req, res) => {
    const query = req.query.name?.toLowerCase() || "";
    const results = searchData.filter(sat => sat.name.toLowerCase().includes(query));
    res.json(results);
});

// Endpoint para detalles de un satélite
app.get("/satelliteInfo/:id", (req, res) => {
    const id = Number(req.params.id);
    const satellite = satellitesData.find(sat => sat.id === id);
    if (satellite) {
        res.json(satellite);
    } else {
        res.status(404).json({ error: "Satélite no encontrado" });
    }
});

// Endpoint para descargar modelo 3D

const modelsDir = path.join('./models');

app.get('/satelliteInfo/model/:fileName', (req, res) => {
  const fileName = req.params.fileName;

  // Evitar ataques de path traversal (../)
  if (!fileName.endsWith('.usdz') || fileName.includes('..') || fileName.includes('/')) {
    return res.status(400).send('Invalid file name');
  }

  const filePath = path.join(modelsDir, fileName);

  if (!fs.existsSync(filePath)) return res.status(404).send('Model file not found');

  // Servir el archivo con el mismo nombre
  res.setHeader('Content-Type', 'model/vnd.usdz+zip');
  res.setHeader('Content-Disposition', `attachment; filename=${fileName}`);
  fs.createReadStream(filePath).pipe(res);
});


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

