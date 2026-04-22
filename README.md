# 🚀 Desafio final EmPower 5.0 Doações

## 📌Sobre o Projeto

A API **doações** foi projetada para informa a localização de endereços para retirada de **Doações**

- roupa
- agua 
- higiene
- alimentos

Essa API nos permite criar, visualizar, atualizar ocorrencias.

## 🛠️Tecnologias utilizadas

- Node.js
- Express
- SQLite
- SQLite3
- Postman
- Nodemon

---

## 📦Instalação

`npm install`

---

## ▶️Como Executar

```bash
npm run dev
```

`http://localhost:3002`

[Clique Aqui](http://localhost:3002)

---

## 🗄️Banco de Dados

O banco de dados é criado automaticamente ao iniciar o projeto.

```
database.db
```

## 🧾Tabela

| Campo            | Descrição                                |
| ---------------- | -----------------------------------------|
| id               | Idenficador único                        |
| nome             | nome do solicitante                      |
| endereço         | Onde ira ocorrer a retirada              |
| roupa            | infomação se ira doar roupa sim ou não   |
| alimento         | infomação se ira doar alimento sim ou não|
| higiene          | infomação se ira doar higiene sim o não  |
| agua             | infomação se ira doar agua sim o não     |
| data_registro    | Data do registro                         |
| hora_registro    | Hora do registro                         |

---

## 🔗Endpoints

### Rota Inicial

```http
GET /
```

Retorna uma página HTML simples com informações da API.

---

### Rota para listar todos as doações

```http
GET /doacoes
```

Retorna todos os registros do banco de dados

---


### Rota para criar um nova doações

```http
POST /doacoes
```

### Body (JSON)

```json
{
  "id": 10,
    "nome": "francisca lacerda das vieiras",
    "endereco": "Rua 25 de Março 31",
    "telefone": "11978237117",
    "roupa": "sim",
    "alimento": "não",
    "higiene": "não",
    "agua": "não",
    "data_registro": "12/05/2026",
    "hora_registro": "15:40"
}
```


## 🔐 Segurança

A API utiliza `?` nas queries SQL:

```sql
WHERE id = ?
```

Isso evita o SQL Injection

---

## 📚Conceitos

- CRUD (Create, Read, Uldate e Delete)
- Rotas com Express
- Métodos/Verbos HTTP

---

## 👩‍💻Projeto Educacional

obrigado pela ajuda de vocês por esta desenvolvendo melhor ainda preciso melhorar mais com voces estou no caminho certo obrigado karine e fernanda 
