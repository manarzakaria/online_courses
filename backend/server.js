const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/online_courses')
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

// Routes
const coursesRouter = require('./routes/courses');
app.use('/api/courses', coursesRouter);

app.get('/', (req, res) => {
  res.json({ message: 'Online Courses API' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
