# Next.js JWT Authentication with Prisma

Bu proje Next.js ve Prisma kullanarak JWT tabanlı kullanıcı kayıt ve giriş sistemi içerir.

## Özellikler

- ✅ Kullanıcı kayıt sistemi (email, şifre, isim)
- ✅ Kullanıcı giriş sistemi  
- ✅ JWT token tabanlı kimlik doğrulama
- ✅ Oturum kontrolü
- ✅ Şifre hashleme (bcrypt)
- ✅ Prisma ORM ile MySQL veritabanı
- ✅ API Routes (`/pages/api/`)

## API Endpoints

### POST `/api/auth/register`
Yeni kullanıcı kaydı
```json
{
  "email": "user@example.com",
  "password": "123456",
  "name": "John Doe" // opsiyonel
}
```

### POST `/api/auth/login`
Kullanıcı girişi
```json
{
  "email": "user@example.com",
  "password": "123456"
}
```

### GET `/api/auth/me`
Mevcut kullanıcı bilgileri (JWT token gerekli)
```
Authorization: Bearer YOUR_JWT_TOKEN
```

## 🚀 Vercel ve Railway ile Production Kurulum

### 1. Railway Veritabanı Kurulumu

1. [Railway.app](https://railway.app) hesabı oluşturun
2. "New Project" → "Provision MySQL" seçin
3. MySQL database oluşturulduktan sonra "Connect" → "Connection URL" kopyalayın
4. Format: `mysql://root:PASSWORD@containers-us-west-xxx.railway.app:PORT/railway`

### 2. Vercel Deployment

1. Projeyi GitHub'a push edin
2. [Vercel](https://vercel.com) hesabınızla GitHub repo'yu import edin
3. Environment Variables ekleyin:

```env
DATABASE_URL=mysql://root:your-password@containers-us-west-xxx.railway.app:6543/railway
JWT_SECRET=8f2c9e4d6b7a5c3f1e8d9c4b7a6e5f3d2c1a9b8e7f6d5c4b3a2e1f9c8d7b6a5e4f3d2c1
NEXTAUTH_URL=https://your-project-name.vercel.app
NODE_ENV=production
```

4. Build command otomatik olarak `npm run vercel-build` çalışacak
5. Deploy butonuna tıklayın

### 3. Local Development Kurulumu

1. Dependencies'leri yükleyin:
```bash
npm install
```

2. `.env` dosyası oluşturun:
```env
DATABASE_URL="mysql://root:your-railway-password@containers-us-west-xxx.railway.app:6543/railway"
JWT_SECRET="8f2c9e4d6b7a5c3f1e8d9c4b7a6e5f3d2c1a9b8e7f6d5c4b3a2e1f9c8d7b6a5e4f3d2c1"
NEXTAUTH_URL="http://localhost:3000"
```

3. Prisma client generate edin:
```bash
npm run db:generate
```

4. Development server'ı başlatın:
```bash
npm run dev
```

## Kullanım

1. `http://localhost:3000` adresine gidin
2. "Register" butonuna tıklayarak yeni hesap oluşturun
3. "Login" butonuna tıklayarak giriş yapın
4. Giriş yaptıktan sonra JWT token otomatik olarak localStorage'a kaydedilir
5. Ana sayfada kullanıcı profil bilgilerinizi görebilirsiniz

## Veritabanı Schema

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Güvenlik

- Şifreler bcrypt ile hashlenir (12 salt rounds)
- JWT tokenlar 7 gün geçerlidir
- API endpoints uygun validation içerir
- Sensitive data (password hash) client'a gönderilmez

## Geliştirme

```bash
# Prisma Studio'yu açmak için
npm run db:studio

# Veritabanı değişikliklerini push etmek için
npm run db:push

# Prisma client'ı yeniden generate etmek için
npm run db:generate
```