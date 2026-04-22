const express = require("express");
const { criarBanco } = require("./database");
const cors =require('cors')

const app = express();

app.use (cors())
app.use(express.json());


app.get("/doacoes", async (req, res) => {
  const db = await criarBanco();

  const listaDoacoes = await db.all(`SELECT * FROM doacoes`);

  res.json(listaDoacoes)
});

//Rota Específica
app.get("/doacoes/:id", async (req, res) => {
  const { id } = req.params;

  const db = await criarBanco();

  const doacoes = await db.all(
    `SELECT * FROM doacoes WHERE id = ?`,
    [id],
  );
  res.json(doacoes);
});

//Rota POST 

app.post("/doacoes", async (req, res) => {
  const {
    nome, endereco, telefone, roupa, alimento, higiene, agua, data_registro, hora_registro 
  } = req.body;

  const db = await criarBanco();

  await db.run(
    `INSERT INTO doacoes (nome, endereco, telefone, roupa, alimento, higiene, agua, data_registro, hora_registro) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    
    [
      nome, endereco, telefone, roupa, alimento, higiene, agua, data_registro, hora_registro ],
  );

  //Envia uma resposta de confirmação para o cliente que fez a requisição
  res.send(
    `doacoes novas registrado: ${nome} registrado na data ${data_registro} por ${hora_registro} `,
  );
});








//Criando uma Variavel inteligente para a porta
const PORT = process.env.PORT || 3002;

//Ligando o Servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});



