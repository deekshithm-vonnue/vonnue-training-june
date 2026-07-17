const curry = require("./curry");


function sum(a, b, c) {
  return a + b + c;
}



test("Normal case  - Curry succesfull",()=>{
    expect(curry(sum)(1,2,3)).toBe(6)
})

test("Edge case  - Curry succesfull",()=>{
    expect(curry(sum)(1)(2)(3)).toBe(6)
})

// test("Error case - Curry error",()=>{
//     expect(curry(sum)(1,2)(3,4)).toBe(10)
// })