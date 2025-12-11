const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

let usuariosSalvos = [];

app.post("/usuarios", (req, res) => {
  const usuariosRecebidos = req.body;

  if (!Array.isArray(usuariosRecebidos)) {
    return res.status(400).json({ erro: "Esperado um array de usuários." });
  }

  usuariosSalvos.push(...usuariosRecebidos);

  fs.writeFileSync("usuarios.json", JSON.stringify(usuariosSalvos, null, 2));

  res.json({
    mensagem: "Usuários recebidos com sucesso!",
    total_salvo: usuariosSalvos.length
  });
});

app.get("/usuarios", (req, res) => {
  res.json(usuariosSalvos);
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
