import express from 'express';
import cors from 'cors';
import bfhlHandler from './api/bfhl.js';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/bfhl', bfhlHandler);

app.get('/', (req, res) => {
  res.send("BFHL API is live - Aayush Sharma");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
