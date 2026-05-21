# Desafio Técnico — Programa Trainee Crawler/RPA & IA

## Sobre o projeto

Este projeto foi desenvolvido como parte do desafio técnico do programa Trainee Crawler/RPA & IA da IN8 Holding / Devnology.

O objetivo do projeto é realizar web scraping no site:

https://books.toscrape.com

Os dados coletados são estruturados e exportados em:

- JSON
- CSV

---

# Tecnologias utilizadas

- Node.js
- Axios
- Cheerio
- Jest
- ESLint
- Docker
- GitLab CI/CD

---

# Funcionalidades

- Coleta automática de livros
- Paginação automática
- Conversão de rating textual para número
- Exportação JSON
- Exportação CSV
- Testes automatizados
- Lint automatizado
- Container Docker
- Pipeline CI/CD

---

# Estrutura dos dados

## JSON

```json
{
  "title": "Livro",
  "price": "£51.77",
  "availability": "In stock",
  "rating": 3,
  "link": "https://books.toscrape.com/..."
}
```

## CSV

Campos:

- title
- price
- availability
- rating
- link

---

# Como rodar o projeto

## Rodando localmente

Instalar dependências:

```bash
npm install
```

Executar scraper:

```bash
npm start
```

Executar testes:

```bash
npm test
```

Executar lint:

```bash
npm run lint
```

---

# Rodando com Docker

Build da imagem:

```bash
docker build -t desafio-crawler .
```

Executar container:

```bash
docker run --rm desafio-crawler
```

---

# Pipeline GitLab CI/CD

O pipeline possui 4 stages:

## lint

Executa ESLint para validar qualidade do código.

## test

Executa os testes unitários com Jest.

## build

Realiza build da imagem Docker.

## deploy

Simula deploy para AWS ECS utilizando comandos echo.

Executa apenas na branch main.

---

# Decisões técnicas

Foi escolhido Node.js por ser uma tecnologia com a qual tenho maior familiaridade e produtividade.

O uso de Axios e Cheerio permitiu uma extração simples e eficiente dos dados HTML.

A paginação automática foi implementada para demonstrar escalabilidade da coleta.

Foi utilizado delay entre requisições para respeitar boas práticas de scraping.

---

# Uso de Inteligência Artificial

Durante o desenvolvimento foram utilizadas ferramentas de IA como ChatGPT para:

- Estruturação inicial do scraper
- Ajustes de Docker
- Configuração de ESLint
- Estruturação do pipeline CI/CD
- Boas práticas de scraping
- Debug de erros

A IA foi utilizada como ferramenta de apoio para acelerar aprendizado e desenvolvimento.

---

# Melhorias futuras

Com mais tempo seria possível implementar:

- Persistência em banco de dados
- Browser automation com Playwright
- Observabilidade e logs estruturados
- Retry automático em falhas
- Proxy rotation / anti-bot
- Deploy real em AWS ECS
- Integração com IA para enriquecimento de dados