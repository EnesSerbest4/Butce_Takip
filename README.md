# Kişisel Bütçe ve Harcama Takibi

Kullanıcıların gelir-gider işlemlerini, banka/nakit hesaplarını ve harcama kategorilerini tek bir merkezden yönetebilmelerini sağlayan tam yığın (Full-Stack) web uygulaması.

## Özellikler

* **Kimlik Doğrulama & Güvenlik:** JWT (JSON Web Token) tabanlı kayıt/giriş sistemi, `bcryptjs` ile parola şifreleme ve kullanıcı bazlı veri izolasyonu.
* **Çoklu Hesap Yönetimi:** Nakit, Banka Hesabı, Kredi Kartı ve Dijital Cüzdan tanımlama; anlık bakiye güncelleme ve hesap silme.
* **Gelir & Gider İşlemleri:** Hesap ve kategori seçerek gelir/gider kaydı oluşturma, işlem silindiğinde ilgili hesap bakiyesinin otomatik geri alınması (atomik veritabanı işlemleri).
* **Kategori Yönetimi & Filtreleme:** Varsayılan hazır kategorilerle başlangıç, özel kategori ekleme/silme ve işlem geçmişinde tür ile kategoriye göre anlık filtreleme.
* **Finansal Özet Paneli (Dashboard):** Toplam bakiye, toplam gelir, toplam gider ve net durum metriklerinin gerçek zamanlı hesaplanması.
* **Otomatik Test & CI/CD:** `Jest` ve `Supertest` ile yazılmış entegrasyon testleri ve GitHub Actions üzerinde izole MySQL servisiyle otomatik test/build doğrulaması.

---

## Teknoloji Yığını

| Katman | Teknolojiler |
| :--- | :--- |
| **Frontend** | React, Vite, React Router DOM, Axios, CSS3 |
| **Backend** | Node.js, Express.js, JWT, bcryptjs, dotenv |
| **Veritabanı & ORM** | MySQL 8.0, Sequelize ORM |
| **Test & Otomasyon** | Jest, Supertest, GitHub Actions CI |

---

## Proje Dizin Yapısı

```text
Butce_Takip/
├── .github/workflows/
│   └── ci.yml                 # GitHub Actions CI (MySQL + API Test + Vite Build)
├── client/                    # React + Vite Frontend uygulaması
│   ├── src/
│   │   ├── components/        # Navbar, ProtectedRoute vb. bileşenler
│   │   ├── context/           # AuthContext (Oturum yönetimi)
│   │   ├── pages/             # Dashboard, Accounts, Categories, Login, Register
│   │   └── services/          # Axios API istemcisi
│   └── package.json
├── config/
│   └── database.js            # Sequelize MySQL bağlantı ayarları
├── controllers/               # İş mantığı ve endpoint denetleyicileri
├── middlewares/               # JWT doğrulama ve merkezi hata yönetimi
├── models/                    # User, Account, Category, Transaction modelleri
├── routes/                    # RESTful API rota tanımlamaları
├── seeders/
│   └── initialData.js         # Başlangıç kategori verileri
├── tests/
│   └── api.test.js            # Jest & Supertest API test senaryoları
├── app.js                     # Express uygulama yapılandırması
├── server.js                  # Veritabanı senkronizasyonu ve sunucu başlatıcı
└── package.json