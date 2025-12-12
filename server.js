const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let usuarios = []; 

app.post("/usuarios", (req, res) => {
  const dados = req.body;

  if (!Array.isArray(dados)) {
    return res.status(400).json({ erro: "Esperado um array de usuários" });
  }

  usuarios.push(...dados);
  console.log("Usuários recebidos:", dados);

  res.json({ mensagem: "Usuários salvos com sucesso!", total: usuarios.length });
});

app.get("/usuarios", (req, res) => {
  res.json(usuarios);
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
