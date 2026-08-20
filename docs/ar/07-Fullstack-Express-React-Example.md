# 7. مشروع عملي كامل (Fullstack Express.js + React + MongoDB)

في هذا الفصل سنقوم ببناء تطبيق Fullstack حقيقي متكامل يتكون من:
1. **Backend**: سيرفر Node.js + Express.js API.
2. **Frontend**: تطبيق واجهة مستخدم React.js (مبني بـ Vite).
3. **Database**: قاعدة بيانات MongoDB.

---

## 1. هيكلية مجلدات المشروع (Directory Structure)

```text
my-fullstack-app/
├── backend/
│   ├── src/
│   │   └── server.js
│   ├── package.json
│   ├── Dockerfile
│   └── .dockerignore
├── frontend/
│   ├── src/
│   │   └── App.jsx
│   ├── package.json
│   ├── Dockerfile
│   └── .dockerignore
└── docker-compose.yml
```

---

## 2. إعداد الـ Backend (Express.js)

### ملف `backend/package.json`:
```json
{
  "name": "backend",
  "version": "1.0.0",
  "main": "src/server.js",
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^7.5.0",
    "cors": "^2.8.5"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
```

### ملف `backend/src/server.js`:
```javascript
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongo-db:27017/mydb';

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB successfully!'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Express Backend is running inside Docker!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend Server running on port ${PORT}`);
});
```

### ملف `backend/Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

### ملف `backend/.dockerignore`:
```text
node_modules
.git
npm-debug.log
```

---

## 3. إعداد الـ Frontend (React + Vite)

### ملف `frontend/Dockerfile`:
```dockerfile
# مرحلة البناء والتشغيل للتطوير والتجربة
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev", "--", "--host"]
```

### ملف `frontend/.dockerignore`:
```text
node_modules
dist
.git
```

---

## 4. إعداد ملف `docker-compose.yml` الرئيسي

هذا الملف يجمع الخدمات الثلاث ويربط بينها في شبكة موحدة تلقائياً:

```yaml
version: '3.8'

services:
  # 1. قاعدة البيانات MongoDB
  mongo-db:
    image: mongo:6-jammy
    container_name: fullstack-mongo
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db
    restart: always

  # 2. خادم الـ Backend (Express.js)
  backend-api:
    build: ./backend
    container_name: fullstack-backend
    ports:
      - "5000:5000"
    environment:
      - PORT=5000
      - MONGO_URI=mongodb://mongo-db:27017/mydb
    volumes:
      - ./backend:/app
      - /app/node_modules
    depends_on:
      - mongo-db
    restart: always

  # 3. واجهة المستخدم Frontend (React)
  frontend-ui:
    build: ./frontend
    container_name: fullstack-frontend
    ports:
      - "3000:3000"
    volumes:
      - ./frontend:/app
      - /app/node_modules
    depends_on:
      - backend-api
    restart: always

# حفظ بيانات MongoDB نهائياً
volumes:
  mongo_data:
```

---

## 5. خطوات التشغيل والاختبار

1. **تشغيل كافة الخدمات بأمر واحد:**
```bash
docker compose up -d --build
```

2. **التأكد من حالة الحاويات الشغالة:**
```bash
docker compose ps
```

3. **اختبار الـ Backend API:**
افتح متصفحك أو استخدم `curl`:
```bash
curl http://localhost:5000/api/health
```
النتيجة المتوقعة:
`{"status":"OK","message":"Express Backend is running inside Docker!"}`

4. **إيقاف وتصفية التطبيق بالكامل:**
```bash
docker compose down
```
