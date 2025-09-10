# Imagen base ligera de Node
FROM node:18-alpine

# Crear directorio de trabajo
WORKDIR /app

# Copiar package.json y package-lock.json primero (mejora caché de capas)
COPY package*.json ./

# Instalar dependencias (incluye prisma para migraciones)
RUN npm install

# Copiar el resto del código
COPY . .

# Generar cliente de Prisma
RUN npx prisma generate

# Compilar TypeScript
RUN npm run build

# Exponer puerto
EXPOSE 4000

# Variables de entorno por defecto
ENV NODE_ENV=production
ENV PORT=4000

# Comando de arranque (ejecuta migraciones y luego arranca el servidor)
CMD npx prisma migrate deploy && node dist/index.js