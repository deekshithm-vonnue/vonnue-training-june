const chunk = require("./chunk");

test("test successfull", () => {
  expect(chunk([1, 2, 3, 4], 2)).toEqual([
    [1, 2],
    [3, 4],
  ]);
});

test("testing edge case", () => {
  expect(chunk([1, 2, 3, 4, 5], 3)).toEqual([
    [1, 2, 3],
    [4, 5],
  ]);
});

test("testing to show error", () => {
  expect(chunk([1, 2, 3, 4, 5])).toEqual([
    [1, 2],
    [3, 4],
    [5, ""],
  ]);
});

test("testing to show error", () => {
  expect(() => {
    chunk([1, 2, 3, 4, 5], 0);
  }).toThrow("You must have chunkSize atleast 1");
});
