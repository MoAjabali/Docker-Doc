# 2. الصور (Images) والحاويات (Containers) وسطر الأوامر (CLI)

في هذا الفصل سنغوص في التعامل العملي مع **Docker CLI** للتحكم في الصور والحاويات، وفهم دورة حياة الحاوية وكيفية توجيه المنافذ (Port Mapping).

---

## 1. سحب وتصفح الصور (Docker Images)

الصور هي القوالب الأساسية جاهزة الاستخدام.

### سحب صورة من Docker Hub (`docker pull`)
```bash
docker pull nginx:latest
```
*يطلب هذا الأمر سحب أحدث صورة لسيرفر Nginx من متجر Docker Hub.*

### عرض الصور الموجودة محلياً (`docker images`)
```bash
docker images
```
تظهر النتيجة بالشكل التالي:
| REPOSITORY | TAG | IMAGE ID | CREATED | SIZE |
| :--- | :--- | :--- | :--- | :--- |
| nginx | latest | a6eb07356e05 | 2 days ago | 142MB |
| node | 18-alpine | e128b99d5a10 | 1 week ago | 170MB |

### حذف صورة محلياً (`docker rmi`)
```bash
docker rmi nginx:latest
```

---

## 2. تشغيل الحاويات (Docker Containers)

الأمر الأساسي والأكثر أهمية هو `docker run`.

### تشغيل حاوية بسيطة:
```bash
docker run nginx
```
*هذا الأمر سيسحب الصورة تلقائياً إذا لم تكن موجودة، ثم يشغل الحاوية في التيرمنال مباشرة (Foreground).*

### خيارات التمرير المهمة في `docker run`:

| الخيار | المعنى / الاستخدام | مثال |
| :--- | :--- | :--- |
| `-d` | تشغيل الحاوية في الخلفية (Detached Mode) | `docker run -d nginx` |
| `--name` | تسمية الحاوية باسم مخصص ومحدد | `docker run --name my-web-server nginx` |
| `-p` | ربط وتوجيه المنافذ `host_port:container_port` | `docker run -p 8080:80 nginx` |
| `-e` | إضافة متغير بيئة (Environment Variable) | `docker run -e POSTGRES_PASSWORD=secret postgres` |
| `-v` | ربط مجلد محلي بالحاوية (Volume / Bind Mount) | `docker run -v $(pwd):/app node` |
| `--rm` | حذف الحاوية تلقائياً فور توقفها | `docker run --rm alpine echo "Hello"` |
| `-it` | تشغيل الحاوية بنمط تفاعلي (Interactive Terminal) | `docker run -it ubuntu bash` |

### مثال عملي مكتمل لتشغيل سيرفر Nginx على المنفذ 8080:
```bash
docker run -d --name nginx-web -p 8080:80 nginx
```
الآن عند فتح المتصفح والدخول إلى `http://localhost:8080` ستظهر لك صفحة Nginx الترحيبية!

---

## 3. دورة حياة الحاوية (Container Lifecycle)

```
[ Image ] -- (docker run) --> [ Running Container ]
                                     |
                              (docker stop)
                                     v
                             [ Stopped Container ] -- (docker rm) --> [ Deleted ]
                                     |
                             (docker start)
                                     v
                             [ Running Container ]
```

### عرض الحاويات الشغالة حالياً:
```bash
docker ps
```

### عرض جميع الحاويات (الشغالة والمتوقفة):
```bash
docker ps -a
```

### إيقاف حاوية تشغيلية:
```bash
docker stop nginx-web
```

### إعادة تشغيل حاوية متوقفة:
```bash
docker start nginx-web
```

### إعادة تشغيل الحاوية (Restart):
```bash
docker restart nginx-web
```

### حذف حاوية متوقفة:
```bash
docker rm nginx-web
```

### حذف حاوية بالقوة (حتى لو كانت شغالة):
```bash
docker rm -f nginx-web
```

---

## 4. إرسال وتسمية الصور (Tagging & Pushing)

عند بناء أو تعديل صورة ورغبتك في رفعها إلى متجر Docker Hub:

1. **إعادة تسمية الصورة (Tagging):**
```bash
docker tag my-app:latest myusername/my-app:1.0.0
```

2. **تسجيل الدخول لـ Docker Hub:**
```bash
docker login
```

3. **رفع الصورة (Pushing):**
```bash
docker push myusername/my-app:1.0.0
```
