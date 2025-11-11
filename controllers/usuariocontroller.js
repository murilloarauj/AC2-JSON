const usuarios = [];

exports.getAllUsers = (req, res) => {
res.json(usuarios);
};

exports.createUser = (req, res) => { 
    const novoUsuario = req.body;
    usuarios.push(novoUsuario);
    res.status(201).json(
        {'messagem' : 'Usuário criado com sucesso!'}
    );
};

exports.getUserById = (req, res) => {
    const userId = req.params.id;
    const usuario = usuarios.find(u => u.id === userId);
    if (!usuario) {
        return res.status(404).json({'messagem' : 'Usuário não encontrado!'});
    }
    res.json({'usuario' : {'id': userId}});
};