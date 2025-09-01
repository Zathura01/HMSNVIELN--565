const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const todoRoutes = require('./routes/todo');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/tododb');

app.use('/todos', todoRoutes);

app.listen(3000, () => console.log('Server running on 3000'));
