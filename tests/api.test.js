const request = require('supertest');
const app = require('../app');
const { sequelize } = require('../models');
const seedCategories = require('../seeders/initialData');

let authToken = '';
let createdAccountId = null;

const testUser = {
  adSoyad: 'Test Kullanicisi',
  email: `test_${Date.now()}@ornek.com`,
  sifre: '123456'
};

beforeAll(async () => {
  await sequelize.sync();
  await seedCategories();
});

afterAll(async () => {
  await sequelize.close();
});

describe('Kisisel Butce ve Harcama Takibi API Testleri', () => {
  test('1. GET / -> API saglik kontrolu 200 donmeli', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toContain('Calisiyor');
  });

  test('2. GET /api/accounts -> Token olmadan erisim 401 donmeli', async () => {
    const res = await request(app).get('/api/accounts');
    expect(res.statusCode).toBe(401);
  });

  test('3. POST /api/auth/register -> Yeni kullanici kaydi basarili olmali', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send(testUser);

    expect([200, 201]).toContain(res.statusCode);
  });

  test('4. POST /api/auth/login -> Giris yapip JWT token almali', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: testUser.email,
        sifre: testUser.sifre
      });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
    authToken = res.body.token;
  });

  test('5. POST /api/accounts -> Yetkili kullanici hesap olusturabilmeli', async () => {
    const res = await request(app)
      .post('/api/accounts')
      .set('Authorization', `Bearer ${authToken}`)
      .send({
        hesapAdi: 'Test Banka Hesabi',
        hesapTuru: 'Banka',
        bakiye: 5000
      });

    expect([200, 201]).toContain(res.statusCode);
    createdAccountId = res.body.id || res.body.hesap?.id;
  });

  test('6. GET /api/dashboard/summary -> Bütçe ozeti verileri donmeli', async () => {
    const res = await request(app)
      .get('/api/dashboard/summary')
      .set('Authorization', `Bearer ${authToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('ozet');
    expect(res.body.ozet.toplamBakiye).toBe(5000);
  });
});