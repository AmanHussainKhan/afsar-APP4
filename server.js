
require('dotenv').config(); // load environment variables from .env
const app = require('./src/app');
const { sequelize } = require('./src/models'); // Sequelize instance
const db = require('./src/models');  // index.js

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected successfully.');
    await sequelize.sync({alter:true})
    .then(()=>console.log(`Database synced successfully`))
    .catch((err)=>console.error(`Error syncing database`,err))

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
})();
