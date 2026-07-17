const partial = require("./partial");


function sum(a, b, c) {
  return a + b + c;
}



test("Normal case  - Partial succesfull",()=>{
    expect(partial(sum,1)(2,3)).toBe(6)
})

test("Edge case  - Partial succesfull",()=>{
    expect(partial(sum)(1,2,3)).toBe(6)
})

// test("Error case - partial error",()=>{
//     expect(partial(sum,1,2,4)).toBe(10)
// })