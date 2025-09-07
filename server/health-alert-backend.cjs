const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// Configure your SMTP credentials here
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER, // Your Gmail address
    pass: process.env.EMAIL_PASS  // Your Gmail app password
  }
});

app.post('/api/health', async (req, res) => {
  const { heartRate, temperature, location, recipientEmail } = req.body;
  let alertType = null;
  if (heartRate > 100) alertType = 'Fréquence Cardiaque élevée';
  if (temperature > 37.5) alertType = 'Température élevée';

  if (alertType && recipientEmail) {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: recipientEmail,
      subject: `Alerte Santé: ${alertType}`,
      text: `Une alerte a été déclenchée pour l'utilisateur.\n\nType: ${alertType}\nValeur: ${alertType === 'Fréquence Cardiaque élevée' ? heartRate + ' bpm' : temperature + '°C'}\nDernière localisation: ${location}`
    };
    try {
      await transporter.sendMail(mailOptions);
      return res.json({ success: true, message: 'Alerte envoyée par email.' });
    } catch (err) {
      return res.status(500).json({ success: false, message: 'Erreur lors de l’envoi de l’email.' });
    }
  }
  res.json({ success: true, message: 'Données reçues, aucune alerte.' });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
