import express from 'express';
import cors from 'cors';

const app = express();

app.use(express.json());
app.use(cors(
  {
    origin:[
      'http://localhost:5173',
      'http://localhost:5174',
      'http://localhost:3000'
      // Add Production URL Here
    ],
    credentials:true,
  }
));

app.get('/api/message', (req, res) => {
  res.json({ message: 'Hello From Docker Server' });
});


const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

