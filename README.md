# NLW Connect Node

Backend desenvolvido, como ambiente de estudos, durante o evento NLW Connect da Rocketseat. A aplicação é uma API RESTful que gerencia inscrições em eventos e um sistema de referências (convites) usando links únicos.

## 🚀 Tecnologias

Este projeto foi desenvolvido utilizando as seguintes tecnologias de ponta no ecossistema Node.js:

- **[Fastify](https://fastify.dev/):** Framework web rápido e com baixo overhead.
- **[TypeScript](https://www.typescriptlang.org/):** Tipagem estática para JavaScript.
- **[Drizzle ORM](https://orm.drizzle.team/):** ORM moderno e leve para TypeScript.
- **[PostgreSQL](https://www.postgresql.org/):** Banco de dados relacional robusto.
- **[Redis](https://redis.io/):** Armazenamento de estrutura de dados em memória, utilizado para contagem de acessos (rankings).
- **[Zod](https://zod.dev/):** Validação de esquemas e tipos.
- **[Swagger](https://swagger.io/):** Documentação interativa da API.
- **[Docker](https://www.docker.com/):** Containerização do ambiente de desenvolvimento.

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:

- [Node.js](https://nodejs.org/) (versão 20 ou superior recomendada)
- [npm](https://www.npmjs.com/) (gerenciador de pacotes)
- [Docker](https://www.docker.com/) e [Docker Compose](https://docs.docker.com/compose/)

## 🔧 Configuração do Ambiente

1. **Clone o repositório:**

    ```bash
    git clone <URL_DO_SEU_REPOSITORIO>
    cd NLW_Connect_Node
    ```

2. **Instale as dependências:**

    ```bash
    npm install
    ```

3. **Configuração das Variáveis de Ambiente:**
    Crie um arquivo `.env` na raiz do projeto com base nas chaves utilizadas. O projeto espera as seguintes variáveis:

    ```env
    # Servidor
    PORT=

    # Banco de Dados (URL de conexão do PostgreSQL)
    POSTGRES_URL=""

    # Redis (URL de conexão do Redis)
    REDIS_URL=""

    # URL Web (para redirecionamento de convites)
    WEB_URL=""
    ```

## 🐳 Executando com Docker

O projeto possui um arquivo `docker-compose.yml` para facilitar a subida dos bancos de dados (PostgreSQL e Redis).

1. **Suba os containers:**

    ```bash
    docker-compose up -d
    ```

2. **Aguarde** até que os containers do Postgres e Redis estejam prontos.

## 🗄️ Banco de Dados e Migrations

Utilizando o Drizzle Kit, você pode gerenciar o esquema do banco de dados.

1. **Gere as migrations (se houver alterações no schema):**

    ```bash
    npx drizzle-kit generate
    ```

2. **Execute as migrations para criar as tabelas:**

    ```bash
    npx drizzle-kit migrate
    ```

    *Nota: Certifique-se de que o container do Postgres esteja rodando.*

## ▶️ Executando o Projeto

Para iniciar o servidor de desenvolvimento:

```bash
npm run dev
```

O servidor iniciará (por padrão) em `http://localhost:3333`.

## 📖 Documentação da API

A documentação interativa da API (Swagger UI) está disponível em:

**[http://localhost:3333/docs](http://localhost:3333/docs)**

Lá você pode testar as rotas de:

- Inscrição em eventos.
- Acesso a links de convite (redirecionamento e contagem).

## 🛠️ Comandos Úteis

- `npm run dev`: Inicia o servidor em modo watch.
- `npx drizzle-kit studio`: Abre o estúdio do Drizzle para visualizar os dados no navegador.

---

