const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db');
const User = require('./models/user');
const authRoutes = require('./routes/auth'); 
const path = require('path'); 

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());  
app.use('/uploads', 
  express.static(path.join(__dirname,'middleware', 'uploads'))
);


app.use('/api/auth', authRoutes); 

sequelize.sync({ alter: true}).then(() => {
  console.log('Database connected');
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}) 
 .catch(err => {
  console.log("error syncing database", err);
  
 });




