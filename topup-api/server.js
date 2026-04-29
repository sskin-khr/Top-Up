const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN; // set via env
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || '7492654527'; // override via env if needed

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors()); // Tambahkan middleware CORS

app.post('/api/topup', async (req, res) => {
    const { userId, userName, inputNominal, paymentMethod } = req.body;

    const message = `
📢 *Permintaan Top-Up Baru* 📢

👤 *User ID:* ${userId}
👥 *Nama Pengguna:* ${userName}
💵 *Nominal:* ${inputNominal}
💳 *Metode Pembayaran:* ${paymentMethod}

🔔 Mohon segera diproses.
    `;

    try {
        if (!TELEGRAM_BOT_TOKEN) {
            console.error('TELEGRAM_BOT_TOKEN is not configured. Set process.env.TELEGRAM_BOT_TOKEN');
            return res.status(500).send('Telegram bot token not configured');
        }

        await axios.post(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
            chat_id: TELEGRAM_CHAT_ID,
            text: message,
            parse_mode: 'Markdown' // Agar format markdown diterapkan
        });
        res.status(200).send('Success');
    } catch (error) {
        console.error('Error sending message to Telegram:', error);
        res.status(500).send('Error');
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
