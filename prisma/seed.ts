import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.pregunta.deleteMany();
  await prisma.leccion.deleteMany();
  await prisma.curso.deleteMany();

  const curso = await prisma.curso.create({
    data: { nombre: 'Introducción a Node', descripcion: 'Curso básico' }
  });

  const leccion1 = await prisma.leccion.create({ data: { nombre: 'Fundamentos', cursoId: curso.id } });
  const leccion2 = await prisma.leccion.create({ data: { nombre: 'Prisma', cursoId: curso.id } });

  await prisma.pregunta.createMany({
    data: [
      {
        enunciado: '¿Qué comando inicia un proyecto node?',
        opciones: ['npm init', 'git init', 'npm start', 'node init'],
        respuestaCorrecta: 'npm init',
        leccionId: leccion1.id
      },
      {
        enunciado: '¿Prisma es?',
        opciones: ['Un ORM', 'Un framework UI', 'Un servidor web', 'Un SGBD'],
        respuestaCorrecta: 'Un ORM',
        leccionId: leccion2.id
      }
    ]
  });

  console.log('Seed completado');
}

main().catch(e => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());