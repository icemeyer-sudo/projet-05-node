const express = require("express");
const cors = require('cors')
require('dotenv').config();
const port = process.env.PORT || 5000;
const mysql = require("mysql");

const app = express();

const pool = mysql.createPool({
    connectionLimit: 10,
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    port: 3306,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

app.use(cors())

app.get("/", (req, res) => {
    res.status(404).json("Hello World");
});

const properties = require("./routes/properties")
app.use("/properties", properties);

app.get("/countProperties", (req, res) => {
    pool.query("SELECT COUNT(*) AS totalOfProperties FROM properties", (error, rows) => {
        if (error) {
            return res.status(500).json({ message: "Erreur base de donnees" });
        }
        const totalOfProperties = rows[0].totalOfProperties;
        res.json({ totalOfProperties });
    });
});

app.listen(port, () => {
    console.log("SERVER ONLINE");
});