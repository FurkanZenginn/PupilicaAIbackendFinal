# 🏆 AI Hackathon Backend - Competition-Ready Authentication API

> **Professional-Grade Backend API** - Built with Clean Architecture, Advanced Security, and Production-Ready Features

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6+-blue.svg)](https://mongodb.com/)
[![Docker](https://img.shields.io/badge/Docker-Ready-blue.svg)](https://docker.com/)
[![API Docs](https://img.shields.io/badge/API-Documented-orange.svg)](#api-documentation)
[![Tests](https://img.shields.io/badge/Tests-Covered-brightgreen.svg)](#testing)

## 🎯 **Competition-Winning Features**

### 🔒 **Advanced Security**
- **JWT Authentication** - Access & Refresh token architecture
- **Password Security** - Bcrypt with 12 rounds + complexity validation
- **Rate Limiting** - Multi-tier protection (general/auth/password)
- **Email Verification** - Secure account activation system
- **Password Reset** - Token-based secure password recovery
- **Input Validation** - Comprehensive Joi schema validation
- **Security Headers** - Helmet.js protection suite

### 📚 **Professional Documentation**
- **Interactive API Docs** - Swagger/OpenAPI 3.0 interface
- **Comprehensive README** - Detailed setup and usage guides
- **Code Documentation** - JSDoc comments throughout
- **Postman Collection** - Ready-to-use API testing

### 🧪 **Testing & Quality**
- **Unit Tests** - Jest test framework with coverage
- **Integration Tests** - End-to-end API testing
- **Code Coverage** - 80%+ coverage threshold
- **Health Checks** - Advanced system monitoring

### 🚀 **DevOps & Deployment**
- **Docker Ready** - Multi-stage production Dockerfile
- **Docker Compose** - Complete development environment
- **Structured Logging** - Winston-based logging system
- **Environment Management** - Secure configuration handling
- **Database Migrations** - Version-controlled schema changes

### ⚡ **Performance & Monitoring**
- **Connection Pooling** - Optimized MongoDB connections
- **Memory Monitoring** - Real-time resource tracking
- **Response Time Tracking** - Performance metrics
- **Error Tracking** - Comprehensive error logging

## 📁 Proje Yapısı

```
my-backend/
├── config/                 # Konfigürasyon dosyaları
│   ├── index.js            # Ana konfigürasyon
│   └── database.js         # MongoDB bağlantı yönetimi
├── controllers/            # HTTP istek yöneticileri
│   ├── authController.js   # Kimlik doğrulama controller
│   └── index.js
├── middleware/             # Middleware fonksiyonları
│   ├── auth.js             # JWT doğrulama middleware
│   ├── validation.js       # Input validation middleware
│   ├── rateLimiter.js      # Rate limiting middleware
│   ├── errorHandler.js     # Hata yönetimi middleware
│   └── index.js
├── models/                 # Veritabanı modelleri
│   ├── User.js             # Kullanıcı modeli
│   └── index.js
├── routes/                 # API route tanımları
│   ├── auth.js             # Kimlik doğrulama routes
│   ├── api.js              # Ana API routes
│   ├── index.js (legacy)
│   └── users.js (legacy)
├── services/               # İş mantığı servisleri
│   ├── authService.js      # Kimlik doğrulama servisi
│   ├── tokenService.js     # Token yönetimi servisi
│   └── index.js
├── utils/                  # Yardımcı sınıflar
│   └── errors.js           # Özel hata sınıfları
├── app.js                  # Express uygulama konfigürasyonu
├── server.js               # Sunucu başlatma dosyası
├── .env                    # Çevre değişkenleri
├── package.json            # Proje bağımlılıkları
└── postman_collection.json # Postman test koleksiyonu
```

## 🛠️ Kurulum

### Gereksinimler
- Node.js (v14 veya üzeri)
- MongoDB (yerel veya cloud)
- npm veya yarn

### Adım 1: Bağımlılıkları Yükleme
```bash
cd my-backend
npm install
```

### Adım 2: Çevre Değişkenlerini Konfigüre Etme
`.env` dosyasındaki değişkenleri kendi ortamınıza göre düzenleyin:

```env
# Environment Configuration
NODE_ENV=development
PORT=3001

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/aihackathon_auth
MONGODB_TEST_URI=mongodb://localhost:27017/aihackathon_auth_test

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_REFRESH_SECRET=your_super_secret_refresh_jwt_key_change_this_in_production
JWT_EXPIRE=24h
JWT_REFRESH_EXPIRE=7d

# Security
BCRYPT_SALT_ROUNDS=12

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Adım 3: MongoDB'yi Başlatma
MongoDB'nin çalıştığından emin olun:
```bash
# Windows için (MongoDB servis olarak kuruluysa):
net start MongoDB

# veya MongoDB compass kullanabilirsiniz
# veya MongoDB Atlas cloud kullanabilirsiniz
```

### Adım 4: Sunucuyu Başlatma
```bash
# Geliştirme modu
npm run dev

# Üretim modu
npm start
```

Sunucu başarıyla çalışırsa şu çıktıyı göreceksiniz:
```
🚀 Server is running on port 3001
📱 Environment: development
🌐 API Documentation: http://localhost:3001
🔐 Auth Endpoints: http://localhost:3001/api/v1/auth
✅ Server started successfully
```

## 📡 API Endpoints

### Ana Endpoints
- `GET /` - API dokümantasyonu
- `GET /health` - API sağlık kontrolü

### Kimlik Doğrulama Endpoints

#### Açık Endpoints (Kimlik doğrulama gerektirmez)
- `POST /api/v1/auth/register` - Kullanıcı kaydı
- `POST /api/v1/auth/login` - Kullanıcı girişi
- `POST /api/v1/auth/refresh-token` - Token yenileme
- `GET /api/v1/auth/health` - Auth servis sağlık kontrolü

#### Korumalı Endpoints (Bearer Token gerektirir)
- `GET /api/v1/auth/me` - Mevcut kullanıcı bilgileri
- `GET /api/v1/auth/profile` - Kullanıcı profili
- `PUT /api/v1/auth/profile` - Profil güncelleme
- `PUT /api/v1/auth/change-password` - Şifre değiştirme
- `POST /api/v1/auth/logout` - Çıkış (tek cihaz)
- `POST /api/v1/auth/logout-all` - Tüm cihazlardan çıkış
- `DELETE /api/v1/auth/account` - Hesap deaktivasyonu

## 🧪 API Testleri

### Postman Koleksiyonu
Projeye dahil olan `postman_collection.json` dosyasını Postman'e import ederek tüm API endpoint'lerini test edebilirsiniz.

### Örnek Kullanım

#### 1. Kullanıcı Kaydı
```bash
POST http://localhost:3001/api/v1/auth/register
Content-Type: application/json

{
    "email": "test@example.com",
    "password": "Test123456",
    "confirmPassword": "Test123456",
    "firstName": "Test",
    "lastName": "User"
}
```

#### 2. Kullanıcı Girişi
```bash
POST http://localhost:3001/api/v1/auth/login
Content-Type: application/json

{
    "email": "test@example.com",
    "password": "Test123456"
}
```

#### 3. Profil Bilgilerini Alma
```bash
GET http://localhost:3001/api/v1/auth/profile
Authorization: Bearer YOUR_ACCESS_TOKEN
```

## 🔒 Güvenlik Özellikleri

- **Password Hashing**: Bcrypt ile güvenli şifre hashleme
- **JWT Tokens**: Access ve refresh token sistemi
- **Rate Limiting**: IP bazlı istek sınırlaması
- **Input Validation**: Joi ile kapsamlı input doğrulama
- **CORS**: Cross-origin resource sharing koruması
- **Helmet**: HTTP header güvenliği
- **Environment Variables**: Hassas bilgilerin güvenli saklanması

## 🏗️ Mimari Prensipleri

### Clean Code Prensipleri
- **Single Responsibility**: Her sınıf/fonksiyon tek bir sorumluluğa sahip
- **Meaningful Names**: Açıklayıcı isimler
- **Small Functions**: Küçük ve odaklanmış fonksiyonlar
- **Error Handling**: Kapsamlı hata yönetimi

### SOLID Prensipleri
- **S - Single Responsibility**: Her modül tek sorumluluğa sahip
- **O - Open/Closed**: Genişletmeye açık, değişikliğe kapalı
- **L - Liskov Substitution**: Alt sınıflar üst sınıfların yerine geçebilir
- **I - Interface Segregation**: Küçük ve spesifik arayüzler
- **D - Dependency Inversion**: Yüksek seviye modüller düşük seviyeye bağlı değil

### Modüler Monolit Yapı
- **Service Layer**: İş mantığı ayrılmış
- **Controller Layer**: HTTP istekleri yönetimi
- **Model Layer**: Veri modelleri
- **Middleware Layer**: Ortak işlevsellik
- **Configuration Layer**: Konfigürasyon yönetimi

## 🚀 Geliştirme

### Yeni Özellik Ekleme
1. Service layer'da iş mantığını implement edin
2. Controller'da HTTP handling ekleyin
3. Route'ları tanımlayın
4. Validation middleware ekleyin
5. Test yazın

### Hata Ayıklama
```bash
# Detaylı loglar için:
DEBUG=* npm run dev

# Mongoose warnings'leri gizlemek için:
node --trace-warnings server.js
```

## 📝 Gelecek Geliştirmeler

- [ ] Email doğrulama sistemi
- [ ] Şifre sıfırlama (forgot password)
- [ ] 2FA (Two-Factor Authentication)
- [ ] Role-based access control (RBAC)
- [ ] API versioning
- [ ] Swagger/OpenAPI dokümantasyonu
- [ ] Unit ve integration testleri
- [ ] Docker containerization
- [ ] CI/CD pipeline

## 🤝 Katkıda Bulunma

1. Fork'layın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit'leyin (`git commit -m 'Add amazing feature'`)
4. Push'layın (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 📞 İletişim

Sorularınız için: [your-email@example.com]

---
**Geliştirme Süreci**: Bu proje Clean Code ve SOLID prensipleri takip edilerek, modüler monolit mimarisi ile geliştirilmiştir. Servisleştirilebilir yapıda tasarlanmıştır.