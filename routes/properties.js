const express = require("express");
const router = express.Router();
const mysql = require("mysql");

const pool = mysql.createPool({
    connectionLimit: 10,
    host: 'localhost',
    user: 'root',
    port: 3306,
    password: 'root',
    database: 'projet-05',
});

router.get("/", (req, res) => {
    pool.query("SELECT id, title, cover FROM properties ORDER BY id LIMIT 6", (error, rows) => {
        if (error) {
            return res.status(500).json({ message: "Erreur base de donnees" });
        }
        res.json(rows);
    });
});

router.get("/page/:page", (req, res) => {
    const page = req.params.page;
    const itemsPerPage = 6;
    const offset = (page - 1) * itemsPerPage;
    pool.query("SELECT id, title, cover FROM properties ORDER BY id LIMIT ? OFFSET ?", [itemsPerPage, offset], (error, rows) => {
        if (error) {
            return res.status(500).json({ message: "Erreur base de donnees" });
        }
        res.json(rows);
    });
})

router.get("/:id/tags", (req, res) => {
    const id = req.params.id;
    pool.query("SELECT * FROM tags WHERE property_id=?", [id], (error, rows) => {
        if (error) {
            return res.status(500).json({ message: "Erreur base de donnees" });
        }
        res.json(rows);
    });
});

router.get("/:id/equipments", (req, res) => {
    const id = req.params.id;
    pool.query("SELECT * FROM equipments WHERE property_id=?", [id], (error, rows) => {
        if (error) {
            return res.status(500).json({ message: "Erreur base de donnees" });
        }
        res.json(rows);
    });
});

router.get("/:id/pictures", (req, res) => {
    const id = req.params.id;
    pool.query("SELECT * FROM pictures WHERE property_id=?", [id], (error, rows) => {
        if (error) {
            return res.status(500).json({ message: "Erreur base de donnees" });
        }
        res.json(rows);
    });
});

router.get("/:id", (req, res) => {
    const id = req.params.id;
    pool.query("SELECT * FROM properties WHERE id=?", [id], (error, rows) => {
        if (error) {
            return res.status(500).json({ message: "Erreur base de donnees" });
        }
        res.json(rows);
    });
});

module.exports = router;