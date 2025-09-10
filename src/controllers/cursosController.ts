import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const getCursos = async (_req: Request, res: Response) => {
  try {
    const cursos = await prisma.curso.findMany();
    res.json(cursos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error obteniendo cursos' });
  }
};

export const createCurso = async (req: Request, res: Response) => {
  try {
    const { nombre, descripcion } = req.body;
    if (!nombre) return res.status(400).json({ error: 'nombre requerido' });
    const curso = await prisma.curso.create({ data: { nombre, descripcion } });
    res.status(201).json(curso);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error creando curso' });
  }
};

export const getCursoLecciones = async (req: Request, res: Response) => {
  try {
    const cursoId = Number(req.params.cursoId);
    const lecciones = await prisma.leccion.findMany({
      where: { cursoId },
      select: { id: true, nombre: true }
    });
    res.json(lecciones);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error obteniendo lecciones' });
  }
};

export const getLeccionPreguntas = async (req: Request, res: Response) => {
  try {
    const leccionId = Number(req.params.leccionId);
    const preguntas = await prisma.pregunta.findMany({
      where: { leccionId },
      select: { id: true, enunciado: true, opciones: true }
    });
    // shuffle
    for (let i = preguntas.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [preguntas[i], preguntas[j]] = [preguntas[j], preguntas[i]];
    }
    res.json(preguntas);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error obteniendo preguntas' });
  }
};

export const evaluarPregunta = async (req: Request, res: Response) => {
  try {
    const { preguntaId, respuesta } = req.body;
    if (!preguntaId || respuesta === undefined) return res.status(400).json({ error: 'Faltan parámetros' });
    const pregunta = await prisma.pregunta.findUnique({ where: { id: Number(preguntaId) } });
    if (!pregunta) return res.status(404).json({ error: 'Pregunta no encontrada' });
    const correcta = pregunta.respuestaCorrecta === respuesta;
    res.json({ correcta, correctAnswer: pregunta.respuestaCorrecta });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al evaluar' });
  }
};