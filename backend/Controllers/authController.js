const db = require("../Config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = (req, res) => {
    const { username, email, password } = req.body;

    bcrypt.hash(password, 10, (err, hash) => {
        if (err) throw err;

        db.query(
            "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
            [username, email, hash],
            (error) => {
                if (error) return res.status(400).json(error);
                res.json({ message: "User registered" });
            }
        );
    });
};

exports.login = (req, res) => {
    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email = ?",
        [email],
        (err, users) => {
            if (err) throw err;
            if (users.length === 0)
                return res.status(404).json({ message: "User not found" });

            const user = users[0];

            bcrypt.compare(password, user.password, (err, result) => {
                if (!result)
                    return res.status(401).json({ message: "Wrong password" });

                const accessToken = jwt.sign(
                    { id: user.id },
                    process.env.ACCESS_SECRET,
                    { expiresIn: "15m" }
                );

                const refreshToken = jwt.sign(
                    { id: user.id },
                    process.env.REFRESH_SECRET,
                    { expiresIn: "7d" }
                );

                db.query(
                    "INSERT INTO refresh_tokens (user_id, token) VALUES (?, ?)",
                    [user.id, refreshToken]
                );

                res.json({ accessToken, refreshToken });
            });
        }
    );
};
