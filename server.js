const TelegramBot = require('node-telegram-bot-api');
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ضع توكن البوت هنا
const token = '8299114691:AAHn4YCdXgB_8iKZ2Hwd7RkYq1KxKkqcNq4';
const bot = new TelegramBot(token, { polling: false });

app.get('/get-photo/:userId', async (req, res) => {
    try {
        const userId = req.params.userId;
        const photos = await bot.getUserProfilePhotos(userId);
        
        if (photos.total_count > 0) {
            const fileId = photos.photos[0][0].file_id;
            const fileLink = await bot.getFileLink(fileId);
            return res.json({ photoUrl: fileLink });
        }
        res.status(404).json({ error: "No photo found" });
    } catch (error) {
        res.status(500).json({ error: "Server error" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
