const express = require('express');
const cors = require('cors');
require('dotenv').config();
const uploadRouter = require('./routes/upload');
const chatRouter = require('./routes/chat');

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));

app.use('/api/upload', uploadRouter);
app.use('/api/chat', chatRouter);

app.listen(3001, () => console.log('Backend running on port 3001'));