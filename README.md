# 🏥 Health Management System

A full-stack **Health Management System** built as a DBMS course project. The application provides a clean dashboard to manage patients, doctors, and appointments using a **MySQL** database with a **Node.js/Express** REST API backend and a vanilla **HTML/CSS/JS** frontend.

---

## 📌 Features

- **Add Patients** — Register new patients with name, age, gender, phone, and address.
- **View & Search Patients** — Browse all patients and search by name in real-time.
- **Delete Patients** — Remove patient records (with referential integrity checks for existing appointments).
- **Book Appointments** — Schedule appointments by selecting a patient, doctor, and date/time.
- **View Appointments** — See all appointments with patient and doctor names (via SQL JOINs).
- **Responsive UI** — Animated, mobile-friendly interface with gradient backgrounds and smooth transitions.

---

## 🛠️ Tech Stack

| Layer      | Technology                     |
|------------|--------------------------------|
| Frontend   | HTML5, CSS3, JavaScript (ES6+) |
| Backend    | Node.js, Express.js            |
| Database   | MySQL                          |
| ORM/Driver | mysql2                         |

---

## 📂 Project Structure

```
health-system/
├── backend/
│   ├── .env             # Local credentials (gitignored)
│   ├── .env.example     # Template for environment variables
│   ├── db.js            # MySQL connection configuration
│   ├── server.js        # Express REST API (CRUD endpoints)
│   ├── package.json     # Node.js dependencies
│   └── node_modules/    # (auto-generated)
├── frontend/
│   ├── index.html       # Main dashboard page
│   ├── style.css        # Styling with animations
│   └── script.js        # Frontend logic & API calls
├── .gitignore
└── README.md
```

---

## 🗄️ Database Schema

### Tables

**Patients**
| Column     | Type         | Constraints          |
|------------|--------------|----------------------|
| patient_id | INT          | PRIMARY KEY, AUTO_INCREMENT |
| name       | VARCHAR(100) | NOT NULL             |
| age        | INT          | NOT NULL             |
| gender     | VARCHAR(10)  | NOT NULL             |
| phone      | VARCHAR(15)  | NOT NULL             |
| address    | VARCHAR(255) | NOT NULL             |

**Doctors**
| Column    | Type         | Constraints          |
|-----------|--------------|----------------------|
| doctor_id | INT          | PRIMARY KEY, AUTO_INCREMENT |
| name      | VARCHAR(100) | NOT NULL             |

**Appointments**
| Column           | Type     | Constraints                          |
|------------------|----------|--------------------------------------|
| appointment_id   | INT      | PRIMARY KEY, AUTO_INCREMENT          |
| patient_id       | INT      | FOREIGN KEY → Patients(patient_id)   |
| doctor_id        | INT      | FOREIGN KEY → Doctors(doctor_id)     |
| appointment_date | DATETIME | NOT NULL                             |

### SQL Setup

```sql
CREATE DATABASE health_management_system;
USE health_management_system;

CREATE TABLE Patients (
    patient_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INT NOT NULL,
    gender VARCHAR(10) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    address VARCHAR(255) NOT NULL
);

CREATE TABLE Doctors (
    doctor_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

CREATE TABLE Appointments (
    appointment_id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    appointment_date DATETIME NOT NULL,
    FOREIGN KEY (patient_id) REFERENCES Patients(patient_id),
    FOREIGN KEY (doctor_id) REFERENCES Doctors(doctor_id)
);

-- Sample Doctors
INSERT INTO Doctors (name) VALUES
('Dr. Sharma'), ('Dr. Gupta'), ('Dr. Patel'), ('Dr. Singh'), ('Dr. Mehta');
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16+)
- [MySQL](https://dev.mysql.com/downloads/) (v8+)

### 1. Clone the Repository

```bash
git clone https://github.com/ayush-011/dbms_project.git
cd dbms_project/health-system
```

### 2. Set Up the Database

Run the SQL commands from the **SQL Setup** section above in your MySQL client to create the database, tables, and sample doctors.

### 3. Configure Database Connection

Copy the example environment file and fill in your MySQL credentials:

```bash
cd backend
cp .env.example .env
```

Then edit `backend/.env` with your actual password:

```env
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=health_management_system
```

> **Note:** The `.env` file is gitignored and will never be pushed to GitHub.

### 4. Install Dependencies & Start the Server

```bash
cd backend
npm install
npm start
```

The API server will start on **http://localhost:3000**.

### 5. Open the Frontend

Open `frontend/index.html` directly in your browser, or serve it with any static file server (e.g., Live Server in VS Code).

---

## 📡 API Endpoints

| Method | Endpoint           | Description              |
|--------|--------------------|--------------------------|
| GET    | `/patients`        | List all patients        |
| POST   | `/add-patient`     | Add a new patient        |
| DELETE | `/patients/:id`    | Delete a patient by ID   |
| GET    | `/doctors`         | List all doctors         |
| POST   | `/appointments`    | Book an appointment      |
| GET    | `/appointments`    | List all appointments    |

---

## 👨‍💻 Author

**Ayush**

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
