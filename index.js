const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const usuarios = [];


app.post('/usuarios', (req, res) => {
  const { nome, email } = req.body;

  if (!nome || !email) {
    return res.status(400).json({ erro: 'Nome e email são obrigatórios' });
  }

  const jaExiste = usuarios.some(u => u.email === email);
  if (jaExiste) {
    return res.status(409).json({ erro: 'Email já cadastrado' });
  }

  const novoUsuario = {
    id: usuarios.length + 1,
    nome,
    email
  };

  usuarios.push(novoUsuario);
  res.status(201).json(novoUsuario);
});

app.get('/usuarios', (req, res) => {
  res.json(usuarios);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
