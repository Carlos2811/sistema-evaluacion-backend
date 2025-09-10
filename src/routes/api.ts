import { Router } from 'express';
import {
  getCursos, getCursoLecciones, getLeccionPreguntas, evaluarPregunta, createCurso
} from '../controllers/cursosController';

const router = Router();

router.get('/cursos', getCursos);
router.post('/cursos', createCurso);
router.get('/cursos/:cursoId/lecciones', getCursoLecciones);
router.get('/lecciones/:leccionId/preguntas', getLeccionPreguntas);
router.post('/evaluar', evaluarPregunta);

export default router;