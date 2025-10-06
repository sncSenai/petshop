-- tabela de donos
CREATE TABLE donos (
  id SERIAL PRIMARY KEY,
  nome_completo VARCHAR(255) NOT NULL,
  cpf VARCHAR(14) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  telefone VARCHAR(20),
  endereco TEXT,
  criado_em TIMESTAMP DEFAULT NOW()
);

-- tabela de pets
CREATE TABLE pets (
  id SERIAL PRIMARY KEY,
  id_dono INT NOT NULL REFERENCES donos(id) ON DELETE CASCADE,
  nome_pet VARCHAR(255) NOT NULL,
  especie VARCHAR(50),
  raca VARCHAR(100),
  data_nascimento DATE,
  observacoes TEXT,
  criado_em TIMESTAMP DEFAULT NOW()
);