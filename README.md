# 🎯 Sistema de Evaluaciones - Backend

Este proyecto implementa una **API RESTful** utilizando **Node.js, Express, TypeScript, Prisma** y **PostgreSQL** como base de datos.

---

## 🚀 Tecnologías
- Node.js + Express
- TypeScript
- Prisma ORM
- PostgreSQL
- ts-node-dev para desarrollo


## 📦 Instalación y configuración

1. Clonar el repositorio:
   git clone <repo-url>
   cd sistema-evaluacion-backend
2. Instalar dependencias:
npm install
3. Crear archivo .env en la raíz:
env
DATABASE_URL="postgresql://usuario:password@localhost:5432/prueba_db?schema=public"
4. Generar cliente de Prisma:
npx prisma generate
5. Ejecutar migraciones:
npx prisma migrate dev --name init
6. Poblar la base de datos con datos iniciales:
npm run seed

▶️ Ejecutar el servidor
Modo desarrollo:
npm run dev
Modo producción:
npm run build
npm start

📚 Endpoints principales
Cursos
GET /api/cursos → Lista todos los cursos
POST /api/cursos → Crear nuevo curso
Lecciones
GET /api/cursos/:cursoId/lecciones → Lista las lecciones de un curso
Preguntas
GET /api/lecciones/:leccionId/preguntas → Lista preguntas de una lección (en orden aleatorio)
Evaluación
POST /api/evaluar

Body ejemplo:
{ "preguntaId": 1, "respuesta": "npm init" }
Respuesta:
{ "correcta": true, "correctAnswer": "npm init" }

📂 Estructura de carpetas
sistema-evaluacion-backend/
 ├─ prisma/
 │   ├─ schema.prisma
 │   └─ seed.ts
 ├─ src/
 │   ├─ controllers/
 │   │   └─ cursosController.ts
 │   ├─ routes/
 │   │   └─ api.ts
 │   ├─ app.ts
 │   └─ index.ts
 ├─ package.json
 └─ tsconfig.json
