const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcrypt');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Jimin@95',
    database: 'medicine_db'
});

db.connect(err => {
    if (err) console.log(err);
    else console.log("✅ Database connected");
});


// 🩺 GET MEDICINE
app.get('/medicine/:name', (req, res) => {
    const name = req.params.name;

    db.query(
        "SELECT * FROM medicines WHERE name = ?",
        [name],
        (err, result) => {
            if (result.length > 0) res.json(result[0]);
            else res.json({});
        }
    );
});


// 🔐 SIGNUP (ENCRYPTED)
app.post('/signup', async (req, res) => {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
        [name, email, hashedPassword],
        (err) => {
            if (err) return res.json({ success: false });
            res.json({ success: true });
        }
    );
});


// 🔐 LOGIN (WITH ROLE)
app.post('/login', (req, res) => {
    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email = ?",
        [email],
        async (err, result) => {

            if (result.length === 0)
                return res.json({ success: false });

            const user = result[0];

            const match = await bcrypt.compare(password, user.password);

            if (match) {
                res.json({
                    success: true,
                    user: user.name,
                    role: user.role
                });
            } else {
                res.json({ success: false });
            }
        }
    );
});


// 👑 ADD MEDICINE (ADMIN)
app.post('/add-medicine', (req, res) => {
    const { name, side_effects, remedy } = req.body;

    db.query(
        "INSERT INTO medicines (name, side_effects, remedy) VALUES (?, ?, ?)",
        [name, side_effects, remedy],
        (err) => {
            if(err) res.json({success:false});
            else res.json({success:true});
        }
    );
});


app.listen(3000, () => console.log("🚀 Server running on port 3000"));