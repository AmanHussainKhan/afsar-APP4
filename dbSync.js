const { sequelize } = require('./models');

(async () => {
  try {
    // Sync all models to DB
    await sequelize.sync({ alter: true }); // alter updates tables without dropping data
    console.log('All models were synchronized successfully.');
  } catch (err) {
    console.error('Error syncing models:', err);
  } finally {
    await sequelize.close(); // close connection
  }
})();
