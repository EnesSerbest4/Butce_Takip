# Kişisel Bütçe ve Harcama Takibi

Kullanıcıların gelir-gider işlemlerini, banka/nakit hesaplarını ve harcama kategorilerini tek bir merkezden yönetebilmelerini sağlayan tam yığın (Full-Stack) web uygulaması.

**Geliştirici:** Enes Serbest (Öğrenci No: 1240606634)  
**Üniversite / Bölüm:** Tekirdağ Namık Kemal Üniversitesi – Bilgisayar Mühendisliği  
**Ders:** Web Programlama  
**GitHub Deposu:** [https://github.com/EnesSerbest4/Butce_Takip](https://github.com/EnesSerbest4/Butce_Takip)

---

## Özellikler

- **Kimlik Doğrulama & Güvenlik:** JWT (JSON Web Token) tabanlı kayıt/giriş sistemi, `bcryptjs` ile parola şifreleme ve kullanıcı bazlı veri izolasyonu.
- **Çoklu Hesap Yönetimi:** Nakit, Banka Hesabı, Kredi Kartı ve Dijital Cüzdan tanımlama; anlık bakiye güncelleme ve hesap silme.
- **Gelir & Gider İşlemleri:** Hesap ve kategori seçerek gelir/gider kaydı oluşturma, işlem silindiğinde ilgili hesap bakiyesinin otomatik geri alınması (atomik veritabanı işlemleri).
- **Kategori Yönetimi & Filtreleme:** Varsayılan hazır kategorilerle başlangıç, özel kategori ekleme/silme ve işlem geçmişinde tür ile kategoriye göre anlık filtreleme.
- **Finansal Özet Paneli (Dashboard):** Toplam bakiye, toplam gelir, toplam gider ve net durum metriklerinin gerçek zamanlı hesaplanması.
- **Otomatik Test & CI/CD:** `Jest` ve `Supertest` ile yazılmış entegrasyon testleri ve GitHub Actions üzerinde izole MySQL servisiyle otomatik test/build doğrulaması.

---

## Kullanılan Teknolojiler

| Katman | Teknolojiler |
| :--- | :--- |
| **Frontend (İstemci)** | React, Vite, React Router DOM, Context API, Axios, CSS3 |
| **Backend (Sunucu)** | Node.js, Express.js, JWT, bcryptjs, dotenv |
| **Veritabanı & ORM** | MySQL 8.0, Sequelize ORM |
| **Test & Otomasyon** | Jest, Supertest, GitHub Actions CI |

---

## Proje Dizin Yapısı

~~~text
Butce_Takip/
├── .github/workflows/
│   └── ci.yml                 # GitHub Actions CI (MySQL + API Test + Vite Build)
├── client/                    # React + Vite Frontend uygulaması
│   ├── public/
│   │   └── Butce_Takip.webp   # Uygulama logosu ve favicon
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
├── screenshots/               # Uygulama ekran görüntüleri
├── seeders/
│   └── initialData.js         # Başlangıç kategori verileri
├── tests/
│   └── api.test.js            # Jest & Supertest API test senaryoları
├── app.js                     # Express uygulama yapılandırması
├── server.js                  # Veritabanı senkronizasyonu ve sunucu başlatıcı
└── package.json
~~~

---

## Kurulum ve Çalıştırma Adımları

### 1. Gereksinimler
* Node.js (v18 veya üzeri)
* MySQL Sunucusu (XAMPP, WAMP veya yerel MySQL servisi)

### 2. Projeyi Klonlama
~~~bash
git clone [https://github.com/EnesSerbest4/Butce_Takip.git](https://github.com/EnesSerbest4/Butce_Takip.git)
cd Butce_Takip
~~~

### 3. Veritabanı ve Ortam Değişkenleri (`.env`)
1. MySQL sunucunuzu başlatın ve `butce_takip_db` adında boş bir veritabanı oluşturun (tablolar ve varsayılan kategoriler sunucu ilk başlatıldığında Sequelize tarafından otomatik oluşturulur).
2. Projenin ana dizininde `.env` dosyası oluşturun ve aşağıdaki ayarları kendi yerel ortamınıza göre düzenleyin:
~~~env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=butce_takip_db
JWT_SECRET=gizli_jwt_anahtari_2026
~~~

### 4. Backend Sunucusunu Başlatma
Ana dizindeyken gerekli paketleri yükleyin ve sunucuyu çalıştırın:
~~~bash
npm install
npm run dev
~~~
*Backend API varsayılan olarak `http://localhost:5000` adresinde çalışacaktır.*

### 5. Frontend Arayüzünü Başlatma
İkinci bir terminal açarak `client` dizinine geçin, bağımlılıkları yükleyin ve arayüzü başlatın:
~~~bash
cd client
npm install
npm run dev
~~~
*Tarayıcınızdan **`http://localhost:5173`** adresine giderek uygulamayı kullanabilirsiniz.*

### 6. Otomatik Testleri Çalıştırma
~~~bash
npm test
~~~

---

## Örnek Kullanıcı Bilgileri

Uygulamayı test etmek için **Kayıt Ol** (`/register`) ekranından yeni bir kullanıcı oluşturabilir veya aşağıdaki örnek hesap bilgilerini kullanabilirsiniz:

| Alan | Değer |
| :--- | :--- |
| **Ad Soyad** | Test Kullanıcısı |
| **E-posta Adresi** | `test@ornek.com` |
| **Şifre** | `Test1234!` |

---

## Uygulama Ekran Görüntüleri

### 1. Giriş ve Kayıt Ekranı
![Giriş Ekranı](screenshots/giris.png)

### 2. Özet Paneli (Dashboard) ve İşlem Yönetimi
![Dashboard Ekranı](screenshots/özet&işlemler.png)

### 3. Hesaplarım ve Bakiye Takibi
![Hesaplar Ekranı](screenshots/hesaplar.png)

### 4. Gelir / Gider Kategorileri
![Kategoriler Ekranı](screenshots/kategoriler.png)

---

## Akademik Dürüstlük ve Yapay Zekâ Aracı Kullanım Açıklaması

Bu proje ödev yönergesi kapsamında **bireysel** olarak geliştirilmiştir. Geliştirme sürecinde yazılım mimarisinin planlanması, hata ayıklama ve dokümantasyon aşamalarında **Google Gemini**  yapay zekâ araçlarından yardımcı araç olarak yararlanılmış olup kullanım kapsamı aşağıda şeffaf biçimde açıklanmıştır:

* **Veritabanı Tasarımı ve API Kurgusu:** `User`, `Account`, `Category` ve `Transaction` modelleri arasındaki bire-çok (`1:N`) ilişkilerin Sequelize ORM üzerinde yapılandırılması ve RESTful API uç noktalarının planlanması aşamalarında fikir alışverişi ve kod incelemesi için kullanılmıştır.
* **Hata Ayıklama (Debugging) ve CI/CD Yapılandırması:** Eksik bağımlılıkların (`package.json`) giderilmesi, JWT kimlik doğrulama akışındaki hataların çözülmesi ve GitHub Actions iş akışı (`.github/workflows/ci.yml`) dosyasının yapılandırılmasında destek alınmıştır.
* **Arayüz İyileştirmeleri ve Görsel Tasarım:** Uygulamaya özel logonun (`Butce_Takip.webp`) oluşturulması ve `Navbar` bileşenine entegre edilmesi sürecinde kullanılmıştır.
* **Dokümantasyon:** `README.md` kurulum ve kullanım kılavuzunun düzenlenmesinde faydalanılmıştır.

*Depoda yer alan tüm kaynak kodlar tarafımdan incelenmiş, yerel ortamda çalıştırılarak test edilmiş ve tüm mimari/kod detayları sözlü olarak açıklanabilecek düzeyde kavranarak teslim edilmiştir.*