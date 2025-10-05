const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(helmet());
app.use(express.json());

// Routes
const projectsRouter = require('./routes/projects');
app.use('/api/projects', projectsRouter);

// Route de test
app.get('/', (req, res) => {
  res.send('Portfolio backend is running 🚀');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});