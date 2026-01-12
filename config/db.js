const db = require('../models');

async function connectDatabase() {
  try {
    await db.sequelize.authenticate();
    console.log('✅ Database connected');
    await db.sequelize.sync({ alter: true });
    console.log('✅ Database synchronized');
  } catch (err) {
    console.error('❌ Database failed:', err.message);
    process.exit(1);
  }
}

module.exports = connectDatabase;