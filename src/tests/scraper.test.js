const {
  ratingToNumber,
} = require("../scraper");

describe("ratingToNumber", () => {
  test("deve converter One para 1", () => {
    expect(ratingToNumber("One")).toBe(1);
  });

  test("deve converter Two para 2", () => {
    expect(ratingToNumber("Two")).toBe(2);
  });

  test("deve converter Five para 5", () => {
    expect(ratingToNumber("Five")).toBe(5);
  });

  test("deve retornar 0 para rating inválido", () => {
    expect(ratingToNumber("Invalid")).toBe(0);
  });
});