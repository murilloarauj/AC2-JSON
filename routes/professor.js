const express = require('express');
const router = express.Router();
const professoresController = require('../controllers/professorcontroller');

router.get('/', professoresController.getAllProfessores);
router.get('/:id', professoresController.getProfessorById);
router.get('/:id/turmas', professoresController.getProfessorTurmasID);
router.put('/:id', professoresController.putAtualizarProfessor);
router.post('/:id/turmas', professoresController.postAdicionarTurma);
router.get('/departamento/:departamento', professoresController.getProfessoredepartamento);
router.delete('/:id', professoresController.deleteProfessor);

module.exports = router;
