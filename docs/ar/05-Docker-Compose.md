# 5. إدارة التطبيقات بـ Docker Compose (Multi-Container Apps)

عندما يبدأ مشروعك في النمو، ستكتشف أن التطبيق لا يتكون من حاوية واحدة فقط، بل من عدة خدمات (مثلاً: Web Server + Database + Redis Cache + Background Workers).

بدلاً من كتابة أوامر `docker run` معقدة لكل حاوية وربط الشبكات والمنافذ يدوياً، يأتي **Docker Compose** ليُتيح لك تعريف وتشغيل كل خدمات مشروعك بأمر واحد فقط عبر ملف `docker-compose.yml`!

---

## بنية ملف `docker-compose.yml`

الملف يكتب بصيغة YAML البسيطة والواضحة.

```yaml
version: '3.8'

services:
  # الخدمة الأولى: تطبيق الويب (Node.js)
  web:
    build: .                           # بناء الصورة من Dockerfile الموجود في المجلد الحالي
    ports:
      - "3000:3000"                    # توجيه المنفذ 3000 على الجهاز إلى 3000 في الحاوية
    environment:
      - NODE_ENV=development
      - DB_HOST=postgres-db            # التواصل مع الحاوية باسم الخدمة مباشرة!
      - REDIS_HOST=redis-cache
    volumes:
      - .:/app                         # ربط المجلد الحالي للتطوير المباشر
      - /app/node_modules
    depends_on:
      - postgres-db                    # عدم تشغيل الـ web إلا بعد إقلاع الحاوية التابعة
      - redis-cache
    restart: always

  # الخدمة الثانية: قاعدة البيانات PostgreSQL
  postgres-db:
    image: postgres:15-alpine          # استخدام صورة جاهزة من Docker Hub
    environment:
      POSTGRES_USER: root
      POSTGRES_PASSWORD: secretpassword
      POSTGRES_DB: my_app_db
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data   # حفظ البيانات بشكل استئنافي دائري

  # الخدمة الثالثة: خادم الكاش Redis
  redis-cache:
    image: redis:alpine
    ports:
      - "6379:6379"

# تعريف المجلدات المستمرة (Volumes)
volumes:
  postgres_data:
```

---

## أهم أوامر Docker Compose

في الإصدارات الحديثة، أصبحت الأوامر تبدأ بـ `docker compose` بدلاً من `docker-compose` بالشرطة.

### 1. تشغيل كل الخدمات في الخلفية (`up`)
```bash
docker compose up -d
```
*سيقوم هذا الأمر ببناء الصور غير المبنية، إيقاف الصور القديمة، إنشاء الشبكات المشتركة، وتشغيل الحاويات بالترتيب الصحيح.*

### 2. إيقاف وحذف الحاويات والشبكات (`down`)
```bash
docker compose down
```
*لحذف الحاويات مع المجلدات (Volumes) أيضاً:*
```bash
docker compose down -v
```

### 3. عرض حالة الخدمات الشغالة (`ps`)
```bash
docker compose ps
```

### 4. متابعة الـ Logs لكل الخدمات أو لخدمة محددة (`logs`)
```bash
# متابعة جميع الخدمات
docker compose logs -f

# متابعة خدمة web فقط
docker compose logs -f web
```

### 5. إعادة بناء الصور بعد تعديل Dockerfile (`build`)
```bash
docker compose build
# أو التشغيل مع إعادة البناء المباشر
docker compose up -d --build
```

### 6. تنفيذ أمر داخل خدمة معينة (`exec`)
```bash
docker compose exec web npm test
```

### 7. إعادة تشغيل جميع الخدمات أو خدمة محددة (`restart`)
```bash
docker compose restart web
```
