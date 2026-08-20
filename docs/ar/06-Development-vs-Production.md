# 6. بيئة التطوير (Dev) مقابل بيئة الإنتاج (Prod)

من أكبر أخطاء المطورين الجدد استدارة نفس ملف Dockerfile وممارسات التطوير المحلية مباشرة في سيرفرات الإنتاج الحية (Production). 

في هذا الفصل سنوضح الفروق الجوهرية وكيف تكتب Dockerfile و Docker Compose مخصص لكل بيئة.

---

## 1. جدول الفروق الجوهرية بين البيئتين

| وجه المقارنة | بيئة التطوير (Development) | بيئة الإنتاج (Production) |
| :--- | :--- | :--- |
| **الهدف الأسمى** | السرعة والتطوير التفاعلي (Hot Reloading) | الأمان، الأداء العالي، وحجم الصورة الأصغر |
| **ربط الكود** | عبر **Bind Mounts** (أي تعديل في كودك يظهر فوراً) | الكود مدمج ومثبت داخل الصورة (Immutable) |
| **المكتبات المثبتة** | جميع المكتبات بما فيها `devDependencies` | فقط مكتبات التشغيل الحقيقية (`--only=production`) |
| **حجم الصورة** | كبير نسبياً (يحتوي أدوات التطوير) | صغير جداً (استخدام Multi-stage & Alpine) |
| **المستخدم (User)** | غالباً `root` لتسهيل الصلاحيات | **Non-root user** مخصص لدواعي الأمان |
| **الـ Logs والـ Debug** | مفصلة وVerbose ومُظهرة للأخطاء | محسنة وموجهة لأنظمة الـ Aggregation مثل ELK أو Datadog |

---

## 2. ميزة البناء المرحلي (Multi-Stage Builds) للإنتاج

تسمح لك هذه الميزة باستخدام صور ضخمة بها أدوات البناء أثناء البناء، ثم نسخ الناتج النهائي فقط (الـ Build Artifacts) إلى صورة خفيفة ونقية جداً للإنتاج!

### مثال عملي لتطبيق React / Vite:

```dockerfile
# ==========================================
# المرحلة الأولى: البناء (Build Stage)
# ==========================================
FROM node:18-alpine AS builder

WORKDIR /app

# نسخ التبعيات وتثبيتها
COPY package*.json ./
RUN npm install

# نسخ الكود وبناء ملفات الإنتاج HTML/JS/CSS
COPY . .
RUN npm run build

# ==========================================
# المرحلة الثانية: التشغيل النهائي للإنتاج (Production Stage)
# ==========================================
FROM nginx:alpine AS production

# نسخ ملفات البناء من المرحلة الأولى فقط إلى مجلد سيرفر Nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# نسخ إعدادات Nginx المخصصة إن وجدت
# COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

# تشغيل Nginx في المظهر الأمامي
CMD ["nginx", "-g", "daemon off;"]
```
*النتيجة:* حجم الصورة ينخفض من أكثر من **800MB** إلى حوالي **25MB** فقط!

---

## 3. فصل إعدادات Docker Compose لكل بيئة

تعد الممارسة الفضلى هي إنشاء ملف Compose رئيسي وقواعد مخصصة لكل بيئة:

### ملف التطوير (`docker-compose.dev.yml`):
```yaml
version: '3.8'

services:
  web:
    build:
      context: .
      target: builder    # استخدام مرحلة البناء التفاعلية
    command: npm run dev
    ports:
      - "3000:3000"
    volumes:
      - .:/app           # Hot Reloading!
      - /app/node_modules
    environment:
      - NODE_ENV=development
```

### ملف الإنتاج (`docker-compose.prod.yml`):
```yaml
version: '3.8'

services:
  web:
    build:
      context: .
      target: production  # استخدام صورة Nginx النظيفة
    ports:
      - "80:80"
    restart: always
    environment:
      - NODE_ENV=production
```

### أمر التشغيل الخاص بكل بيئة:
- **في بيئة التطوير المحلية:**
```bash
docker compose -f docker-compose.dev.yml up -d
```
- **في سيرفر الإنتاج (VPS / Server):**
```bash
docker compose -f docker-compose.prod.yml up -d --build
```
