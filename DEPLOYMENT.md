# 🚀 Vercel ve Railway Deployment Rehberi

## Railway Veritabanı Kurulumu

### Adım 1: Railway Hesabı
1. [Railway.app](https://railway.app) sitesine gidin
2. GitHub ile giriş yapın
3. "New Project" butonuna tıklayın

### Adım 2: MySQL Database Oluşturma
1. "Provision MySQL" seçeneğini seçin
2. Database otomatik olarak oluşturulacak
3. "MySQL" servisine tıklayın
4. "Connect" tabına gidin
5. "Connection URL" kopyalayın

**Railway Connection URL Formatı:**
```
mysql://root:PASSWORD@containers-us-west-xxx.railway.app:PORT/railway
```

### Adım 3: Database Bağlantısını Test Etme
Railway dashboard'da "Query" tabından SQL komutları çalıştırabilirsiniz:
```sql
SHOW TABLES;
```

## Vercel Deployment

### Adım 1: GitHub Repository
1. Projeyi GitHub'a push edin:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/your-repo.git
git push -u origin main
```

### Adım 2: Vercel Import
1. [Vercel](https://vercel.com) hesabınızla giriş yapın
2. "Import Project" → GitHub repository seçin
3. Framework preset: "Next.js" otomatik algılanacak

### Adım 3: Environment Variables
Vercel dashboard'da "Settings" → "Environment Variables" bölümünden ekleyin:

```env
DATABASE_URL=mysql://root:your-password@containers-us-west-xxx.railway.app:6543/railway
JWT_SECRET=8f2c9e4d6b7a5c3f1e8d9c4b7a6e5f3d2c1a9b8e7f6d5c4b3a2e1f9c8d7b6a5e4f3d2c1
NEXTAUTH_URL=https://your-project-name.vercel.app
NODE_ENV=production
```

### Adım 4: Build ve Deploy
1. "Deploy" butonuna tıklayın
2. Build log'larını takip edin
3. Deploy tamamlandığında URL'niz hazır olacak

## Önemli Notlar

### JWT Secret Key
- Production için güçlü, rastgele bir key kullanın
- Örnek: `openssl rand -hex 32` komutuyla generate edebilirsiniz

### Database Migration
- İlk deploy'da Prisma otomatik olarak tabloları oluşturacak
- `npm run vercel-build` scripti otomatik olarak çalışır:
  1. `prisma generate` - Client oluşturur
  2. `prisma db push` - Schema'yı database'e push eder
  3. `next build` - Next.js uygulamasını build eder

### Domain Ayarları
- Vercel otomatik olarak bir subdomain verir: `your-project.vercel.app`
- Custom domain eklemek için: Settings → Domains

### Monitoring
- Vercel Analytics: Otomatik olarak aktif
- Railway Metrics: Database performansını izleyebilirsiniz
- Function logs: Vercel dashboard'da API call'ları görebilirsiniz

## Troubleshooting

### Database Connection Error
```bash
Error: P1001: Can't reach database server
```
**Çözüm:** DATABASE_URL'in doğru olduğundan emin olun, Railway'de database'in aktif olduğunu kontrol edin.

### Build Error
```bash
Error: Cannot find module '@prisma/client'
```
**Çözüm:** `postinstall` script'i package.json'da mevcut, yeniden deploy edin.

### JWT Error
```bash
Error: JWT malformed
```
**Çözüm:** JWT_SECRET environment variable'ının set edildiğinden emin olun.

## Performance Optimizasyonu

### Vercel Functions
- API routes otomatik olarak serverless functions olur
- Cold start süresini azaltmak için connection pooling kullanın

### Database
- Railway MySQL connection limit: 100
- Connection pooling için Prisma otomatik yönetim sağlar

### Next.js
- Static sayfa optimizasyonu için ISR kullanabilirsiniz
- Image optimization Vercel tarafından otomatik sağlanır