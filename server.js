const express = require("express");
const cors = require("cors");
const fs = require("fs");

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
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

