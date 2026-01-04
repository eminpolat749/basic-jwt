const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Tüm auth rotalarını /api altına topluyoruz (Örn: /api/login)
app.use('/api', authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server ${PORT} portunda çalışıyor...`);
});