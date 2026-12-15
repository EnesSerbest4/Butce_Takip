const app = require('./app');
const { sequelize } = require('./models');
const seedCategories = require('./seeders/initialData');

const PORT = process.env.PORT || 5000;

sequelize.sync({ alter: true })
  .then(async () => {
    console.log('Veritabani ve tablolar basariyla senkronize edildi.');
    await seedCategories();
    app.listen(PORT, () => {
      console.log(`Sunucu ${PORT} portunda aktif.`);
    });
  })
  .catch((err) => {
    console.error('Veritabanina baglanirken hata olustu:', err);
  });