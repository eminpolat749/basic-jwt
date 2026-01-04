const sql = require('mssql');
require('dotenv').config();

const config = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_NAME,
    options: {
        encrypt: true,
        trustServerCertificate: true
    }
};

// Bağlantı havuzunu bir kez oluşturup her yerde kullanmak daha performanslıdır
const poolPromise = new sql.ConnectionPool(config)
    .connect()
    .then(pool => {
        console.log('MSSQL Bağlantısı Başarılı ✅');
        return pool;
    })
    .catch(err => console.log('DB Bağlantı Hatası: ', err));

module.exports = { sql, poolPromise };