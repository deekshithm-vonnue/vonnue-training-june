const formatDate = require("./date");

describe("Testing formatDate", () => {
  test("format DD/MM/YYYY", () => {
    expect(formatDate(new Date("2026-06-05"), "DD/MM/YYYY")).toBe("05/06/2026");
  });
  test("format YYYY-MM-DD", () => {
    expect(formatDate(new Date("2026-06-05"), "YYYY-MM-DD")).toBe("2026-06-05");
  });

  test("format Month DD, YYYY", () => {
    expect(formatDate(new Date("2026-06-06"), "Month DD, YYYY")).toBe(
      "Jun 06, 2026",
    );
  });

  test("format relative", () => {
    const threeDaysAgo = new Date();
    threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);
    expect(formatDate(threeDaysAgo, "relative")).toBe("3 days ago");
  });

  test("checking leap year", () => {
    expect(formatDate(new Date("2024-06-06"), "YYYY-MM-DD")).toBe(true);
  });

  test("checking December 31", () => {
    expect(formatDate(new Date("2024-12-31"), "YYYY-MM-DD")).toBe(true);
  });

  test("Testing Invalid date", () => {
    expect(()=>{formatDate("hello", "YYY-MM-DD")}).toThrow("Invalid date");
  });

  test("Testing Invalid format", () => {
    expect(()=>{formatDate(new Date("2026-12-11"), "YYYYMMDD")}).toThrow("Unsupported format");
  });
});
