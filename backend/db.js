const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: "ayush11056",
    database: "health_management_system"
});

db.connect(err => {
    if (err) {
        console.log("DB Error", err);
    } else {
        console.log("Connected to MySQL");
    }
});

module.exports = db;