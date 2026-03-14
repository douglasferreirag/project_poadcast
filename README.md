# 🎧 Podcast Manager

Aplicação inspirada em plataformas como **Netflix**, com o objetivo de centralizar episódios de **podcasts em vídeo**, organizando-os por categorias e permitindo filtros por nome do podcast.

---

# 📌 Descrição

O **Podcast Manager** é uma API simples que fornece episódios de podcasts em formato de vídeo.

Os episódios são organizados por **categorias**, permitindo que o usuário navegue e filtre conteúdos facilmente.

A aplicação retorna dados estruturados contendo:

- Nome do podcast
- Nome do episódio
- ID do vídeo
- Thumbnail (capa)
- Link para assistir
- Categorias associadas

---

# 🎯 Domínio da Aplicação

Podcasts em **formato de vídeo**, geralmente hospedados no **YouTube**.

---

# 🚀 Funcionalidades

## 📂 Listar episódios por categoria

A API retorna episódios organizados em categorias como:

- saúde
- bodybuilder
- mentalidade
- humor
- esporte
- corrida

---

## 🔎 Filtrar episódios por nome do podcast

Permite buscar episódios específicos enviando o **nome do podcast** como parâmetro.

---

# ⚙️ Endpoints

## 📥 GET /episodes

Retorna todos os episódios disponíveis.

### Exemplo de resposta

```json
[
  {
    "podcastName": "flow",
    "episode": "CBUM - Flow #319",
    "videoId": "pQSuQmUfS30",
    "cover": "https://i.ytimg.com/vi/pQSuQmUfS30/maxresdefault.jpg",
    "link": "https://www.youtube.com/watch?v=pQSuQmUfS30",
    "categories": ["saúde", "esporte", "bodybuilder"]
  },
  {
    "podcastName": "flow",
    "episode": "RUBENS BARRICHELLO - Flow #339",
    "videoId": "4KDGTdiOV4I",
    "cover": "https://i.ytimg.com/vi/4KDGTdiOV4I/maxresdefault.jpg",
    "link": "https://www.youtube.com/watch?v=4KDGTdiOV4I",
    "categories": ["esporte", "corrida"]
  }
]
```

---

## 📥 GET /episodes?p=podcastName

Retorna episódios filtrados pelo **nome do podcast** enviado pelo cliente.

### Exemplo de requisição

```
GET /episodes?p=flow
```

### Exemplo de resposta

```json
[
  {
    "podcastName": "flow",
    "episode": "CBUM - Flow #319",
    "videoId": "pQSuQmUfS30",
    "cover": "https://i.ytimg.com/vi/pQSuQmUfS30/maxresdefault.jpg",
    "link": "https://www.youtube.com/watch?v=pQSuQmUfS30",
    "categories": ["saúde", "esporte", "bodybuilder"]
  }
]
```

---

# 🧠 Estrutura de Dados

Cada episódio segue o seguinte formato:

| Campo | Descrição |
|------|-----------|
| podcastName | Nome do podcast |
| episode | Título do episódio |
| videoId | ID do vídeo no YouTube |
| cover | URL da capa do episódio |
| link | Link para assistir o vídeo |
| categories | Lista de categorias relacionadas |

---

# 🛠️ Tecnologias Utilizadas

- **Node.js**
- **TypeScript**
- **TSX**
- **TSUP**
- **API REST**

---

# 📦 Instalação

Clone o repositório:

```bash
git clone https://github.com/seu-usuario/projeto-app-flow.git
```

Entre na pasta do projeto:

```bash
cd projeto-app-flow
```

Instale as dependências:

```bash
npm install
```

---

# ▶️ Rodando o Projeto

### Rodar em modo desenvolvimento

```bash
npm run start:dev
```

---

### Rodar com watch (auto reload)

```bash
npm run start:watch
```

---

### Gerar build do projeto

```bash
npm run dist
```

---

### Rodar versão compilada

```bash
npm run start:dist
```

---

# 📂 Estrutura do Projeto

```
src
 ├── server.ts
 ├── controllers
 ├── services
 ├── routes
 └── models
```

---

# 📄 Licença

Este projeto está sob a licença **ISC**.
