const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = process.env.PORT || 3000;
const uri = process.env.MONGO_URI || 'mongodb://mongo:27017/exampledb';

app.use(express.json());

const voteSchema = new mongoose.Schema({
  author: String,
  message: String,
  createdAt: { type: Date, default: Date.now }
});
const Vote = mongoose.model('Vote', voteSchema);

mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

app.get('/', (req, res) => {
  res.json({ message: 'Node.js + MongoDB example app' });
});

app.post('/votes', async (req, res) => {
  try {
    const vote = new Vote(req.body);
    await vote.save();
    res.status(201).json(vote);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/votes', async (req, res) => {
  const votes = await Vote.find().sort({ createdAt: -1 }).limit(20);
  res.json(votes);
});

app.listen(port, () => {
  console.log(`Server running at http://0.0.0.0:${port}`);
});
