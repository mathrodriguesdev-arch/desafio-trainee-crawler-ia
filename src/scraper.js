const axios = require("axios");
const cheerio = require("cheerio");
const fs = require("fs");
const path = require("path");
const { Parser } = require("json2csv");
const BASE_URL = "https://books.toscrape.com/";
const MAX_PAGES = 5;

function ratingToNumber(ratingClass) {
    const ratings = {
        One: 1,
        Two: 2,
        Three: 3,
        Four: 4,
        Five: 5,
    };

    return ratings[ratingClass] || 0;
}

async function scrapeBooks() {
  const books = [];

  for (let page = 1; page <= MAX_PAGES; page++) {
    const pageUrl =
      page === 1
        ? BASE_URL
        : `${BASE_URL}catalogue/page-${page}.html`;

    console.log(`Coletando página ${page}...`);

    const response = await axios.get(pageUrl, {
      headers: {
        "User-Agent": "MatheusRodrigues-TraineeCrawlerIA/1.0",
      },
    });

    const $ = cheerio.load(response.data);

    $(".product_pod").each((index, element) => {
      const title = $(element).find("h3 a").attr("title");

      const price = $(element)
        .find(".price_color")
        .text()
        .trim();

      const availability = $(element)
        .find(".availability")
        .text()
        .trim();

      const ratingClass = $(element)
        .find(".star-rating")
        .attr("class")
        .split(" ")[1];

      const rating = ratingToNumber(ratingClass);

      const relativeLink = $(element)
        .find("h3 a")
        .attr("href");

      const link = new URL(relativeLink, pageUrl).href;

      books.push({
        title,
        price,
        availability,
        rating,
        link,
      });
    });

    await new Promise((resolve) =>
      setTimeout(resolve, 1000)
    );
  }

  return books;
}

async function main() {
    try {
        const books = await scrapeBooks();

        console.log(`Total de livros encontrados: ${books.length}`);
        console.table(books.slice(0, 5));
        const dataPath = path.join(__dirname, "../data");

        if (!fs.existsSync(dataPath)) {
            fs.mkdirSync(dataPath);
        }

        fs.writeFileSync(
            path.join(dataPath, "books.json"),
            JSON.stringify(books, null, 2)
        );

        const json2csvParser = new Parser();
        const csv = json2csvParser.parse(books);

        fs.writeFileSync(
            path.join(dataPath, "books.csv"),
            csv
        );

        console.log("Arquivos JSON e CSV gerados com sucesso!");
    } catch (error) {
        console.error("Erro ao executar scraper:", error.message);
        process.exit(1);
    }
}

if (require.main === module) {
    main();
}

module.exports = {
    scrapeBooks,
    ratingToNumber,
};