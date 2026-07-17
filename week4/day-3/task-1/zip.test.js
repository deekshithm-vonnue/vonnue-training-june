const zip = require("./zip");

test("ZIP successfull", () => {
  expect(zip([2, 3, 5], [12, 5, 6], [2, 6, 7])).toEqual([
    [2, 12, 2],
    [3, 5, 6],
    [5, 6, 7],
  ]);
});

test("ZIP successfull", () => {
  expect(zip([2, 3, 5], [12, 5, 6, 7], [2, 6, 7, 7])).toEqual([
    [2, 12, 2],
    [3, 5, 6],
    [5, 6, 7],
    [undefined,7,7],
  ]);
});

// test("ZIP successfull", () => {
//   expect(zip([2, 3, 5], [12, 5, 6], [2, 6, 7, 7])).toEqual([
//     [2, 12, 2],
//     [3, 5, 6],
//     [5, 6, 7],
//     [7],
//   ]);
// });