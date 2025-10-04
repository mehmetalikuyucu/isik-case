# Isiksoft Case - Backend API

Bu proje, Node.js ve Express.js kullanılarak geliştirilmiş bir RESTful API'dir. Kullanıcı yönetimi, kimlik doğrulama ve yetkilendirme işlemlerini gerçekleştiren modern bir backend uygulamasıdır.

## 📋 İçindekiler

- [Özellikler](#özellikler)
- [Teknolojiler](#teknolojiler)
- [Kurulum](#kurulum)
- [Kullanım](#kullanım)
- [API Endpoints](#api-endpoints)
- [Proje Yapısı](#proje-yapısı)
- [Veritabanı](#veritabanı)
- [Ortam Değişkenleri](#ortam-değişkenleri)
- [Docker](#docker)

## ✨ Özellikler

- ✅ JWT tabanlı kimlik doğrulama (Access & Refresh Token)
- ✅ Güvenli şifre hashleme (bcrypt)
- ✅ Kullanıcı kayıt ve giriş sistemi
- ✅ Rol tabanlı yetkilendirme (Admin, Manager, Staff, Viewer)
- ✅ Kullanıcı profil yönetimi
- ✅ Token otomatik yenileme (Auto-refresh)
- ✅ CORS desteği
- ✅ Cookie tabanlı token yönetimi
- ✅ PostgreSQL veritabanı entegrasyonu
- ✅ Sequelize ORM
- ✅ Docker desteği
- ✅ Health check endpoint
- ✅ Postman koleksiyonu

## 🛠 Teknolojiler

- **Node.js** - JavaScript runtime
- **Express.js 5.x** - Web framework
- **PostgreSQL** - İlişkisel veritabanı
- **Sequelize 6.x** - ORM (Object-Relational Mapping)
- **JWT** - Token tabanlı kimlik doğrulama
- **bcrypt** - Şifre hashleme
- **Docker** - Konteynerizasyon
- **Nodemon** - Development için otomatik yeniden başlatma

### Bağımlılıklar

```json
{
  "express": "^5.1.0",
  "sequelize": "^6.37.7",
  "pg": "^8.16.3",
  "jsonwebtoken": "^9.0.2",
  "bcrypt": "^6.0.0",
  "cors": "^2.8.5",
  "cookie-parser": "^1.4.7",
  "dotenv": "^17.2.3"
}
```

## 🚀 Kurulum

### Gereksinimler

- Node.js (v14 veya üzeri)
- PostgreSQL (v12 veya üzeri)
- Docker (opsiyonel)

### Adım 1: Projeyi Klonlayın

```bash
git clone <repository-url>
cd backend
```

### Adım 2: Bağımlılıkları Yükleyin

```bash
npm install
```

### Adım 3: Ortam Değişkenlerini Ayarlayın

`.env.example` dosyasını `.env` olarak kopyalayın ve gerekli değerleri doldurun:

```bash
cp .env.example .env
```

`.env` dosyasını düzenleyin:

```env
# Server Configuration
PORT=3000

# Database Configuration
DATABASE=isiksoft_case_db
USERNAME=isiksoft_user
PASSWORD=isiksoft_password
HOST=localhost
DB_PORT=5432

FRONTEND_URL=http://localhost:3001

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here
JWT_REFRESH_SECRET=your_jwt_refresh_secret_key_here

# Development Configuration
IS_DEVELOPMENT=true
```

### Adım 4: Veritabanını Başlatın

#### Docker ile (Önerilen)

```bash
docker-compose up -d
```

#### Manuel PostgreSQL Kurulumu

PostgreSQL'i sisteminize kurun ve aşağıdaki komutu çalıştırın:

```sql
CREATE DATABASE isiksoft_case_db;
CREATE USER isiksoft_user WITH PASSWORD 'isiksoft_password';
GRANT ALL PRIVILEGES ON DATABASE isiksoft_case_db TO isiksoft_user;
```

### Adım 5: Uygulamayı Başlatın

#### Development Modu

```bash
npm run dev
```

#### Production Modu

```bash
npm start
```

Uygulama varsayılan olarak `http://localhost:3000` adresinde çalışacaktır.

## 📝 Kullanım

### Health Check

API'nin çalışır durumda olup olmadığını kontrol edin:

```bash
curl http://localhost:3000/api/health
```

### Postman Koleksiyonu

`postman/` klasöründe hazır Postman koleksiyonu ve environment dosyaları bulunmaktadır:

- `Isiksoft-Case-API.postman_collection.json` - API endpoint'lerini içeren koleksiyon
- `Isiksoft-Case-Local.postman_environment.json` - Local ortam değişkenleri

Bu dosyaları Postman'e import ederek API'yi test edebilirsiniz.

## 🔌 API Endpoints

### Authentication (Kimlik Doğrulama)

| Method | Endpoint | Açıklama | Auth |
|--------|----------|----------|------|
| POST | `/api/auth/register` | Yeni kullanıcı kaydı | ❌ |
| POST | `/api/auth/login` | Kullanıcı girişi | ❌ |
| POST | `/api/auth/logout` | Kullanıcı çıkışı | ✅ |
| POST | `/api/auth/refresh` | Token yenileme | ✅ |
| GET | `/api/auth/me` | Mevcut kullanıcı bilgisi | ✅ |

### User (Kullanıcı)

| Method | Endpoint | Açıklama | Auth |
|--------|----------|----------|------|
| GET | `/api/user` | Tüm kullanıcıları listele | ✅ |
| GET | `/api/user/:id` | Belirli kullanıcıyı getir | ✅ |
| PUT | `/api/user/:id` | Kullanıcı bilgilerini güncelle | ✅ |
| DELETE | `/api/user/:id` | Kullanıcıyı sil | ✅ |

### Health Check

| Method | Endpoint | Açıklama | Auth |
|--------|----------|----------|------|
| GET | `/api/health` | Sistem sağlık kontrolü | ❌ |

### Örnek Request/Response

#### Register (Kayıt)

**Request:**
```bash
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123",
  "firstName": "John",
  "lastName": "Doe",
  "birthdate": "1990-01-01",
  "gender": "male"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "uuid-here",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "viewer",
    "isActive": true
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Login (Giriş)

**Request:**
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "user": {
    "id": "uuid-here",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "viewer"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## 📁 Proje Yapısı

```
backend/
├── src/
│   ├── config/              # Yapılandırma dosyaları
│   │   ├── database.js      # Sequelize veritabanı yapılandırması
│   │   └── jwt.js           # JWT yapılandırması
│   ├── controllers/         # İstek işleyicileri
│   │   ├── auth.controller.js
│   │   ├── user.controller.js
│   │   └── healthCheck.controller.js
│   ├── middlewares/         # Ara katman yazılımları
│   │   ├── auth.middleware.js      # JWT doğrulama
│   │   └── autoRefresh.middleware.js  # Token otomatik yenileme
│   ├── models/              # Sequelize modelleri
│   │   └── user.model.js
│   ├── routes/              # Route tanımlamaları
│   │   ├── index.js
│   │   ├── auth.routes.js
│   │   ├── user.routes.js
│   │   └── healtCheck.routes.js
│   ├── services/            # İş mantığı katmanı
│   │   ├── auth.service.js
│   │   └── user.service.js
│   ├── utils/               # Yardımcı fonksiyonlar
│   │   └── errors.js
│   ├── app.js               # Express uygulama yapılandırması
│   └── server.js            # Sunucu başlatma
├── postman/                 # Postman koleksiyonları
│   ├── Isiksoft-Case-API.postman_collection.json
│   └── Isiksoft-Case-Local.postman_environment.json
├── docker-compose.yml       # Docker Compose yapılandırması
├── package.json
├── .env.example             # Örnek ortam değişkenleri
└── README.md
```

### Katmanlar ve Sorumluluklar

- **Controllers**: HTTP isteklerini alır, servisleri çağırır ve yanıt döner
- **Services**: İş mantığını içerir, veritabanı işlemlerini yönetir
- **Models**: Veritabanı tablolarını temsil eder (Sequelize ORM)
- **Routes**: API endpoint'lerini tanımlar
- **Middlewares**: İstekleri işlemeden önce ara kontroller yapar
- **Config**: Uygulama yapılandırmalarını içerir
- **Utils**: Yardımcı fonksiyonlar ve sabitler

## 💾 Veritabanı

### User Tablosu

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    firstName VARCHAR(255),
    lastName VARCHAR(255),
    birthdate DATE,
    gender ENUM('male', 'female', 'other'),
    avatarUrl VARCHAR(255),
    role ENUM('admin', 'manager', 'staff', 'viewer') DEFAULT 'viewer',
    isActive BOOLEAN DEFAULT true,
    parentId UUID,
    createdAt TIMESTAMP DEFAULT NOW(),
    updatedAt TIMESTAMP DEFAULT NOW()
);
```

### Kullanıcı Rolleri

- **Admin**: Tam yetki
- **Manager**: Yönetici yetkileri
- **Staff**: Personel yetkileri
- **Viewer**: Görüntüleme yetkisi (varsayılan)

## 🔐 Güvenlik

### JWT Token Yapısı

Uygulama iki tip JWT token kullanır:

1. **Access Token**
   - Ömrü: 15 dakika
   - Kullanım: API isteklerinde kimlik doğrulama
   - Cookie'de saklanır (httpOnly, secure, sameSite)

2. **Refresh Token**
   - Ömrü: 7 gün
   - Kullanım: Access token'ı yenilemek
   - Cookie'de saklanır (httpOnly, secure, sameSite)

### Middleware'ler

- **auth.middleware.js**: JWT token doğrulama
- **autoRefresh.middleware.js**: Token süresi dolmak üzereyse otomatik yenileme

### Şifre Güvenliği

- Şifreler bcrypt ile hashlenip saklanır
- Minimum 6 karakter uzunluğu zorunlu
- Salt rounds: 10

## 🐳 Docker

### Docker Compose ile Çalıştırma

Veritabanını Docker container'ında çalıştırmak için:

```bash
docker-compose up -d
```

Container'ı durdurmak için:

```bash
docker-compose down
```

### Docker Compose Yapılandırması

```yaml
version: '3.8'
services:
  db:
    image: postgres:latest
    environment:
      POSTGRES_DB: isiksoft_case_db
      POSTGRES_USER: isiksoft_user
      POSTGRES_PASSWORD: isiksoft_password
    ports:
      - "5432:5432"
```

## 🔧 Ortam Değişkenleri

| Değişken | Açıklama | Varsayılan |
|----------|----------|------------|
| PORT | Sunucu portu | 3000 |
| DATABASE | Veritabanı adı | isiksoft_case_db |
| USERNAME | Veritabanı kullanıcı adı | isiksoft_user |
| PASSWORD | Veritabanı şifresi | isiksoft_password |
| HOST | Veritabanı host | localhost |
| DB_PORT | Veritabanı portu | 5432 |
| FRONTEND_URL | Frontend URL (CORS için) | http://localhost:3001 |
| JWT_SECRET | JWT secret key | - |
| JWT_REFRESH_SECRET | JWT refresh secret key | - |
| IS_DEVELOPMENT | Development modu | true |

## 📊 Geliştirme

### Kodlama Standartları

- ES6+ JavaScript sözdizimi kullanılır
- Async/await ile asenkron işlemler
- Try-catch blokları ile hata yönetimi
- RESTful API tasarım prensipleri
- MVC mimarisi benzeri katmanlı yapı

### Scripts

```bash
# Development modu (nodemon ile)
npm run dev

# Production modu
npm start

# Test (henüz tanımlanmamış)
npm test
```


**Not**: Bu proje Isiksoft için bir case study projesidir.
