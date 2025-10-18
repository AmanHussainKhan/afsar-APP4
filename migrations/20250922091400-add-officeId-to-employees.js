'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
* Add altering commands here.
*
* Example:
* await queryInterface.createTable('users', { id: Sequelize.INTEGER });
*/
  await queryInterface.addColumn("employees","officeId",{
      type:Sequelize.INTEGER,
      references:{
        model:"PoliceOffice",
        key:"id",
      },
      onUpdate:"CASCADE",
      onDelete:"SET NULL",
      allowNull:true
    })

  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn("employees","officeId");
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  }
};


// if something breaks run this------->

// Rollback last migration

         // npx sequelize-cli db:migrate:undo


// Rollback all migrations

        // npx sequelize-cli db:migrate:undo:all


// Re-run migrations after rollback

        // npx sequelize-cli db:migrate


// Check DB schema (to confirm column exists):
