const { poolPromise, sql } = require('./dbConfig');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    const { username, password } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const pool = await poolPromise;
        await pool.request()
            .input('user', sql.NVarChar, username)
            .input('pass', sql.NVarChar, hashedPassword)
            .query('INSERT INTO Users (Username, PasswordHash) VALUES (@user, @pass)');
        
        res.json({ success: true, message: "Kayıt başarılı!" });
    } catch (err) {
        res.status(500).json({ error: "Kayıt hatası: " + err.message });
    }
};

exports.login = async (req, res) => {
    const { username, password } = req.body;
    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('user', sql.NVarChar, username)
            .query('SELECT * FROM Users WHERE Username = @user');

        const user = result.recordset[0];
        if (!user) return res.status(401).json({ error: "Kullanıcı bulunamadı" });

        const isMatch = await bcrypt.compare(password, user.PasswordHash);
        if (!isMatch) return res.status(401).json({ error: "Şifre hatalı" });

        const token = jwt.sign(
            { id: user.Id, username: user.Username }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1h' }
        );
        res.json({ success: true, token });
    } catch (err) {
        res.status(500).json({ error: "Giriş hatası" });
    }
};