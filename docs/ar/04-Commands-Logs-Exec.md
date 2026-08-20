# 4. تنفيذ الأوامر، قراءة الـ Logs، والتشخيص (Commands, Exec & Logs)

من أهم المهارات العملية في التعامل اليومي مع Docker هي القدرة على **الدخول داخل الحاوية** لتصحيح الأخطاء، **قراءة الـ Logs** فورياً، و**تنظيف النظام**.

---

## 1. تنفيذ الأوامر داخل الحاوية (`docker exec`)

عندما تكون الحاوية قيد التشغيل في الخلفية، يمكنك إرسال أي أمر لتفيذه داخلها دون الحاجة لإيقافها.

### الدخول التفاعلي لبيئة الشل (Terminal) داخل الحاوية:
```bash
docker exec -it my-container-name bash
```
*إذا لم تكن أداة `bash` متوفرة في الحاوية (مثل صور Alpine)، استخدم `sh`:*
```bash
docker exec -it my-container-name sh
```

### تنفيذ أمر محدد وتلقي النتيجة فوراً:
- **عرض الملفات داخل الحاوية:**
```bash
docker exec my-container-name ls -la /app
```
- **تشغيل أوامر داخل قاعدة بيانات Postgres أو MySQL داخل الحاوية:**
```bash
docker exec -it my-postgres-db psql -U postgres -d my_database
```

---

## 2. متابعة واستعراض الـ Logs (`docker logs`)

عند حدوث خطأ أو توقف لتطبيقك داخل الحاوية، فإن الـ Logs هي وسيلتك الأولى لمعرفة السبب.

### عرض سجلات الحاوية الكاملة:
```bash
docker logs my-container-name
```

### البث المباشر للسجلات (Live Feed / Follow):
تماماً مثل أمر `tail -f` في Linux، يمكنك التنسط على السجلات فور حدوثها:
```bash
docker logs -f my-container-name
```

### عرض آخر 50 سطر فقط:
```bash
docker logs --tail 50 my-container-name
```

### عرض السجلات مع التوقيت الزمني (Timestamps):
```bash
docker logs -t my-container-name
```

### تجميع الخيارات المتقدمة (عرض آخر 100 سطر مع البث المباشر والتوقيت):
```bash
docker logs -f -t --tail 100 my-container-name
```

---

## 3. التشخيص ومراقبة الموارد (Monitoring & Inspection)

### 1. فحص التفاصيل الكاملة للحاوية (`docker inspect`)
يعرض جميع بيانات الحاوية بصيغة JSON (عنوان الـ IP الداخلي، المجلدات المربوطة، متغيرات البيئة، حالة الصحة):
```bash
docker inspect my-container-name
```
*استخراج IP الحاوية مباشرة:*
```bash
docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' my-container-name
```

### 2. مراقبة استهلاك الموارد المباشر (`docker stats`)
يعرض شاشة تفاعلية في الوقت الفعلي لكل الحاويات الشغالة ومستوى استهلاكها للـ CPU والذاكرة (RAM) والشبكة:
```bash
docker stats
```

### 3. عرض العمليات الشغالة داخل الحاوية (`docker top`)
```bash
docker top my-container-name
```

---

## 4. التنظيف الصارم وإدارة مساحة القرص (System Prune)

مع مرور الوقت، تتراكم الحاويات المتوقفة، الصور غير المستخدمة (Dangling Images)، والمجلدات المتروكة مما يستهلك مساحة الهارد ديسك.

### عرض المساحة المستخدمة بواسطة Docker:
```bash
docker system df
```

### تنظيف الحاويات المتوقفة والصور المهجورة والشبكات غير المستخدمة:
```bash
docker system prune
```

### تنظيف شامل وعميق لكل شيء غير مستخدم حالياً (يشمل المجلدات Volumes):
> [!WARNING]
> احذر عند استخدام الخيار `-a --volumes` في سيرفرات الإنتاج لأنه سيحذف الصور غير الشغالة حالياً والمجلدات غير المربوطة!
```bash
docker system prune -a --volumes
```
