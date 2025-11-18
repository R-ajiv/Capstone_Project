const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

const db = require('./config/db');
const userRoutes = require('./routes/UserRoutes');
const plantRoutes = require('./routes/PlantRoutes');
const quizRoutes = require('./routes/QuizRoutes');

const app = express();
dotenv.config();
const port = process.env.SERVER_PORT || 3000;
db.connectDB();

const corsOptions = {
    origin: process.env.CLIENT_URL,
    credentials: true
};

app.use(cors(corsOptions));
app.use(express.json());
app.use('/', userRoutes);
app.use('/plant', plantRoutes);
app.use('/quiz', quizRoutes);

app.get('/', (req, res) => {
    res.json({message: 'HELLO WORLD'});
})

app.get('*', (req, res) => {
    res.json({message: 'BYE WORLD'});
})

app.listen(port, () => {
    console.log('Server is running...')
});