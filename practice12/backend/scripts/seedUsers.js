const { faker } = require('@faker-js/faker');
const sequelize = require('../config/db');
const User = require('../models/user');

async function insertDummyUsers() {
  try {
    await sequelize.authenticate();
    await sequelize.sync(); 

    await User.destroy({
      where: {},
      truncate: true,
      restartIdentity: true, 
      cascade: true,
    });
    console.log('All users deleted');

    const users = [];

    for (let i = 0; i < 100; i++) {
      users.push({
        username: faker.person.fullName(),
        email: faker.internet.email(),
        password: faker.internet.password(),
        phone: faker.phone.number(),  
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }

    await User.bulkCreate(users);
    console.log('100 dummy users inserted');
    await sequelize.close();
  } catch (error) {
    console.error('error inserting dummy data:', error);
  }
}

insertDummyUsers();
