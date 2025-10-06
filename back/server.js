const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: "neondb_owner",
  host: "ep-rapid-voice-adibwqrc-pooler.c-2.us-east-1.aws.neon.tech",
  database: "neondb",
  password: "npg_gjyM2UHzp0GV",
  port: 5432,
  ssl: true,
});

app.post("/cadastro", async (req, res) => {
  const {
    nome_completo,
    cpf,
    email,
    telefone,
    endereco,
    nome_pet,
    especie,
    raca,
    data_nascimento,
    observacoes,
  } = req.body;

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const insertDonoQuery = `
            INSERT INTO donos (nome_completo, cpf, email, telefone, endereco)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING id;
        `;
    const donoValues = [nome_completo, cpf, email, telefone, endereco];
    const resultDono = await client.query(insertDonoQuery, donoValues);
    const donoId = resultDono.rows[0].id;

    const insertPetQuery = `
            INSERT INTO pets (id_dono, nome_pet, especie, raca, data_nascimento, observacoes)
            VALUES ($1, $2, $3, $4, $5, $6);
        `;
    const petValues = [
      donoId,
      nome_pet,
      especie,
      raca,
      data_nascimento,
      observacoes,
    ];
    await client.query(insertPetQuery, petValues);

    await client.query("COMMIT");

    res.status(201).json({ message: "Cliente e pet cadastrados com sucesso!" });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Erro ao inserir no banco de dados:", error);
    res.status(500).json({ message: "Erro interno do servidor." });
  } finally {
    client.release();
  }
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
