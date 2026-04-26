const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({ error: "Invalid JSON payload" });
    }
    next(err);
});

function sendDbError(res, err) {
    console.error("Database query failed:", err);
    if (err && err.code === "ER_ROW_IS_REFERENCED_2") {
        return res.status(409).json({ error: "Cannot delete patient with existing appointments" });
    }
    return res.status(500).json({ error: "Database operation failed" });
}

/* ADD PATIENT */
app.post("/add-patient", (req, res) => {
    const { name, age, gender, phone, address } = req.body;
    if (!name || !age || !gender || !phone || !address) {
        return res.status(400).json({ error: "All fields are required" });
    }

    const sql = "INSERT INTO Patients (name, age, gender, phone, address) VALUES (?, ?, ?, ?, ?)";
    db.query(sql, [name, age, gender, phone, address], (err, result) => {
        if (err) return sendDbError(res, err);
        res.status(201).json({ message: "Patient Added", id: result.insertId });
    });
});

/* GET PATIENTS */
app.get("/patients", (req, res) => {
    db.query("SELECT * FROM Patients", (err, result) => {
        if (err) return sendDbError(res, err);
        res.json(result);
    });
});

/* DELETE PATIENT */
app.delete("/patients/:id", (req, res) => {
    const patientId = Number(req.params.id);
    if (!Number.isInteger(patientId) || patientId <= 0) {
        return res.status(400).json({ error: "Invalid patient id" });
    }

    db.query("DELETE FROM Patients WHERE patient_id = ?", [patientId], (err, result) => {
        if (err) return sendDbError(res, err);
        if (!result.affectedRows) {
            return res.status(404).json({ error: "Patient not found" });
        }
        res.json({ message: "Patient deleted" });
    });
});

/* GET DOCTORS */
app.get("/doctors", (req, res) => {
    db.query("SELECT doctor_id, name FROM Doctors ORDER BY name", (err, result) => {
        if (err) return sendDbError(res, err);
        res.json(result);
    });
});

/* CREATE APPOINTMENT */
app.post("/appointments", (req, res) => {
    const { patient_id, doctor_id, appointment_date } = req.body;
    const patientId = Number(patient_id);
    const doctorId = Number(doctor_id);

    if (!Number.isInteger(patientId) || !Number.isInteger(doctorId) || !appointment_date) {
        return res.status(400).json({ error: "patient_id, doctor_id and appointment_date are required" });
    }

    const sql = "INSERT INTO Appointments (patient_id, doctor_id, appointment_date) VALUES (?, ?, ?)";
    db.query(sql, [patientId, doctorId, appointment_date], (err, result) => {
        if (err) return sendDbError(res, err);
        res.status(201).json({ message: "Appointment booked", id: result.insertId });
    });
});

/* GET APPOINTMENTS (JOIN) */
app.get("/appointments", (req, res) => {
    const sql = `
    SELECT p.name AS patient, d.name AS doctor, a.appointment_date
    FROM Appointments a
    JOIN Patients p ON a.patient_id = p.patient_id
    JOIN Doctors d ON a.doctor_id = d.doctor_id
    `;

    db.query(sql, (err, result) => {
        if (err) return sendDbError(res, err);
        res.json(result);
    });
});

app.listen(3000, () => console.log("Server running on port 3000"));