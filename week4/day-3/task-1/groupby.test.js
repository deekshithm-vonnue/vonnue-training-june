const { typeCheck } = require("./groupby");
const groupBy = require("./groupby");

test("groupBy is successfull", () => {
  expect(
    groupBy(
      [
        { name: "asparagus", type: "vegetables", quantity: 5 },
        { name: "bananas", type: "fruit", quantity: 0 },
        { name: "goat", type: "meat", quantity: 23 },
        { name: "cherries", type: "fruit", quantity: 5 },
        { name: "fish", type: "meat", quantity: 22 },
      ],
      typeCheck,
    ),
  ).toEqual({
    vegetables: [{ name: "asparagus", type: "vegetables", quantity: 5 }],
    fruit: [
      { name: "bananas", type: "fruit", quantity: 0 },
      { name: "cherries", type: "fruit", quantity: 5 },
    ],
    meat: [
      { name: "goat", type: "meat", quantity: 23 },
      { name: "fish", type: "meat", quantity: 22 },
    ],
  });
});

test("groupBy is successfull", () => {
  expect(
    groupBy(
      [
        { name: "asparagus", type: "vegetables", quantity: 5 },
        { name: "bananas", type: "fruit" },
        { name: "goat", type: "meat", quantity: 23 },
        { name: "cherries", type: "fruit", quantity: 5 },
        { name: "fish", type: "meat", quantity: 22 },
      ],
      typeCheck,
    ),
  ).toEqual({
    vegetables: [{ name: "asparagus", type: "vegetables", quantity: 5 }],
    fruit: [
      { name: "bananas", type: "fruit" },
      { name: "cherries", type: "fruit", quantity: 5 },
    ],
    meat: [
      { name: "goat", type: "meat", quantity: 23 },
      { name: "fish", type: "meat", quantity: 22 },
    ],
  });
});

// test("groupBy is successfull", () => {
//   expect(
//     groupBy(
//       [
//         { name: "asparagus", type: "vegetables", quantity: 5 },
//         { name: "bananas", type: "fruit", quantity: 0 },
//         { name: "goat", quantity: 23 },
//         { name: "cherries", type: "fruit", quantity: 5 },
//         { name: "fish", type: "meat", quantity: 22 },
//       ],
//       typeCheck,
//     ),
//   ).toEqual({
//     vegetables: [{ name: "asparagus", type: "vegetables", quantity: 5 }],
//     fruit: [
//       { name: "bananas", type: "fruit", quantity: 0 },
//       { name: "cherries", type: "fruit", quantity: 5 },
//     ],
//     meat: [{ name: "fish", type: "meat", quantity: 22 }],
//   });
// });
