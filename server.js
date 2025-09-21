const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();


const authController = require('./controllers/authController');
const authMiddleware = require('./middleware/authMiddleware');

const studentRoutes = require('./routes/studentRoutes');


const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(bodyParser.json());

app.post('/api/login', authController.login);

app.use('/api/students',authMiddleware, studentRoutes);


app.get('/', (req, res) => {
res.send({ message: 'Library Admin Backend is running' });
});


app.listen(PORT, () => {
console.log(`Server running on http://localhost:${PORT}`);
});