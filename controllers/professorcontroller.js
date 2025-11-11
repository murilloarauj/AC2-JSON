const professores = [
  {
    id: 1,
    nome: "Prof Carlos",
    idade: 40,
    departamento: "Matemática",
    turmas: [
      { codigo: "9A", disciplina: "MAT101", alunos: ["João", "Maria", "Pedro"] },
      { codigo: "10A", disciplina: "MAT201", alunos: ["Ana", "Luiz"] },
    ],
  },
  {
    id: 2,
    nome: "Prof Ana",
    idade: 35,
    departamento: "História",
    turmas: [
      { codigo: "9A", disciplina: "HIS101", alunos: ["João", "Pedro"] },
      { codigo: "10B", disciplina: "HIS201", alunos: ["Maria", "Carlos", "Luiza"] },
    ],
  },
  {
    id: 3,
    nome: "Prof João",
    idade: 50,
    departamento: "Ciências",
    turmas: [
      { codigo: "9A", disciplina: "CIE101", alunos: ["João", "Maria"] },
      { codigo: "9B", disciplina: "CIE101", alunos: ["Pedro", "Luiz"] },
    ],
  },
];

exports.getAllProfessores = (req, res) => {
  res.json(professores);
};

exports.getProfessorById = (req, res) => {
  const professorId = parseInt(req.params.id);
  const professor = professores.find((p) => p.id === professorId);
  if (professor) {
    res.json(professor);
  } else {
    res.status(404).json({ message: "Professor não encontrado!" });
  }
};

exports.getProfessorTurmasID = (req, res) => {
  const professorId = parseInt(req.params.id);
  const professor = professores.find((p) => p.id === professorId);
  if (professor) {
    res.json(professor.turmas);
  } else {
    res.status(404).json({ message: "Turma não encontrada" });
  }
};

exports.putAtualizarProfessor = (req, res) => {
  const professorId = parseInt(req.params.id);
  const professorIndex = professores.findIndex((p) => p.id === professorId);
  if (professorIndex !== -1) {
    const updatedProfessor = req.body;
    professores[professorIndex] = { ...professores[professorIndex], ...updatedProfessor };
    res.json({ message: "Professor atualizado com sucesso!", professor: professores[professorIndex] });
  } else {
    res.status(404).json({ message: "Professor não encontrado!" });
  }
};

exports.postAdicionarTurma = (req, res) => {
  const professorId = parseInt(req.params.id);
  const professor = professores.find((p) => p.id === professorId);
  if (professor) {
    const novaTurma = req.body;
    professor.turmas.push(novaTurma);
    res.status(201).json({ message: "Turma adicionada com sucesso!", turma: novaTurma });
  } else {
    res.status(404).json({ message: "Professor não encontrado!" });
  }
};

exports.getProfessoredepartamento = (req, res) => {
  const departamento = req.params.departamento;
  const professoresFiltrados = professores.filter(
    (p) => p.departamento.toLowerCase() === departamento.toLowerCase()
  );
  res.json(professoresFiltrados);
};

exports.deleteProfessor = (req, res) => {
  const professorId = parseInt(req.params.id);
  const professorIndex = professores.findIndex((p) => p.id === professorId);
  if (professorIndex !== -1) {
    professores.splice(professorIndex, 1);
    res.json({ message: "Professor deletado com sucesso!" });
  } else {
    res.status(404).json({ message: "ID não existente!" });
  }
};
