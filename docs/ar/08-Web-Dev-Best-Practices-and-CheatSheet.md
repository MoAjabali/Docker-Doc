# 8. أفضل الممارسات وملخص الأوامر (Cheat Sheet)

في هذا الفصل الختامي، سنجمع لك أهم النصائح البرمجية الخاصة بتطوير تطبيقات الويب، بالإضافة إلى جدول مرجعي شامل وسريع (Docker Cheat Sheet) يحتوي على كافة الأوامر التي تحتاجها يومياً.

---

## أولاً: أفضل الممارسات لمطوري الويب (Best Practices)

1. **استخدم دائماً التاج المصغر (Alpine / Slim Images):**
   تجنب استخدام الصور الضخمة مثل `node:latest` (حجمها أكثر من 1GB)، واستبدلها بـ `node:18-alpine` (حجمها أقل من 170MB).

2. **عزل التبعيات بملف `.dockerignore`:**
   تأكد دائماً من وجود `.dockerignore` مستبعداً منه `node_modules` و `.env` و `.git` لتجنب بطء عملية البناء وتسريب البيانات الحساسة.

3. **الاستفادة القصوى من الـ Build Cache:**
   انسخ ملفات التبعيات (`package.json` أو `requirements.txt` أو `Gemfile`) وقم بتثبيتها **قبل** نسخ باقي ملفات المشروع السورس كود.

4. **عدم تشغيل التطبيق كـ Root في الإنتاج:**
   أضف سطر `USER node` أو انشئ مستخدماً غير جذر لحماية سيرفرك من أي ثغرات أمنية.

5. **استخدم متغيرات البيئة `.env`:**
   لا تضع كلمات المرور أو مفاتيح الـ API أبداً داخل Dockerfile أو `docker-compose.yml` مباشرة.

---

## ثانياً: ورقة ملخص الأوامر السريعة (Docker Cheat Sheet)

### 1. أوامر الصور (Images)

| الأمر | الوصف |
| :--- | :--- |
| `docker pull <image>` | سحب صورة من Docker Hub |
| `docker images` | عرض قائمة الصور المحفوظة محلياً |
| `docker rmi <image_id>` | حذف صورة محددة |
| `docker build -t <name:tag> .` | بناء صورة من ملف Dockerfile |
| `docker history <image>` | عرض طبقات الصورة وتاريخ بنائها |

---

### 2. أوامر الحاويات (Containers)

| الأمر | الوصف |
| :--- | :--- |
| `docker run -d -p 8080:80 --name myapp <image>` | تشغيل حاوية في الخلفية مع ربط المنافذ وتسميتها |
| `docker ps` | عرض الحاويات الشغالة حالياً |
| `docker ps -a` | عرض جميع الحاويات (الشغالة والمتوقفة) |
| `docker stop <container>` | إيقاف حاوية تشغيلية |
| `docker start <container>` | تشغيل حاوية متوقفة |
| `docker restart <container>` | إعادة تشغيل الحاوية |
| `docker rm <container>` | حذف حاوية متوقفة |
| `docker rm -f <container>` | إجبار حذف حاوية شغالة |

---

### 3. أوامر التنفيذ، الـ Logs والتشخيص (Exec & Debug)

| الأمر | الوصف |
| :--- | :--- |
| `docker exec -it <container> bash` | الدخول المباشر والتفاعلي للترميز داخل الحاوية |
| `docker logs -f --tail 100 <container>` | متابعة آخر 100 سطر من سجلات الحاوية بثاً مباشراً |
| `docker inspect <container>` | عرض كافة تفاصيل الحاوية بصيغة JSON |
| `docker stats` | عرض استهلاك الموارد المباشر (RAM / CPU) لكافة الحاويات |

---

### 4. أوامر Docker Compose

| الأمر | الوصف |
| :--- | :--- |
| `docker compose up -d` | تشغيل كافة خدمات المشروع في الخلفية |
| `docker compose up -d --build` | إعادة بناء الصور ثم تشغيل كافة الخدمات |
| `docker compose down` | إيقاف وحذف جميع الحاويات والشبكات الخاصة بالمشروع |
| `docker compose down -v` | إيقاف وحذف الحاويات والشبكات والمجلدات (Volumes) |
| `docker compose ps` | عرض حالة الخدمات المعرفة في Compose |
| `docker compose logs -f <service>` | متابعة سجلات خدمة معينة |
| `docker compose exec <service> bash` | الدخول لخدمة مسمّاة في Compose |

---

### 5. أوامر التنظيف والتخلص من المساحات الهادرة (Pruning)

| الأمر | الوصف |
| :--- | :--- |
| `docker system df` | عرض المساحة المستهلكة بواسطة Docker على القرص |
| `docker system prune` | تنظيف الحاويات المتوقفة والصور المهجورة |
| `docker system prune -a --volumes` | تنظيف شامل وكامل لكافة الموارد غير الشغالة حالياً |
