

const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db');
const User = require('./models/user');
const authRoutes = require('./routes/auth'); 

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes); 





// Sync DB and start server
sequelize.sync().then(() => {
  console.log('Database connected');
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});




