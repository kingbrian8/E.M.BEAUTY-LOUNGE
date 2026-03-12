const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Placeholder route for appointments
app.post('/api/appointments', (req, res) => {
  const { name, email, service } = req.body;
  console.log(`Appointment Request: ${name}, ${email}, ${service}`);
  res.status(200).json({ message: 'Appointment request received successfully!' });
});

app.get('/', (req, res) => {
  res.send('E.M Beauty Lounge API is running...');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
