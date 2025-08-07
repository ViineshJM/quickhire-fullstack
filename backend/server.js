const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');


const workerRoutes = require('./routes/workers');
const jobRoutes = require('./routes/jobs');

const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect('mongodb://127.0.0.1:27017/quickhire', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected'))
.catch(err => console.error('❌ MongoDB error:', err));

app.use('/api/workers', workerRoutes);
app.use('/api/jobs', jobRoutes);

const PORT = 5000;
//trim
app.get('/', (req, res) => {
  res.send('🎉 Backend is running');
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
