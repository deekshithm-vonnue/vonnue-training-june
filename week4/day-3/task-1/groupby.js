//groupby

function typeCheck(obj) {
  return obj.type;
}
function groupBy(arr, keyFn) {
  let newObject = {};
  arr.forEach((element) => {
    let type = keyFn(element);
    if (!newObject[type]) newObject[type] = [];
    newObject[type].push(element);
  });
  return newObject;
}

module.exports =groupBy
module.exports.typeCheck = typeCheck


// const inventory = [
//   { name: "asparagus", type: "vegetables", quantity: 5 },
//   { name: "bananas", type: "fruit", quantity: 0 },
//   { name: "goat", type: "meat", quantity: 23 },
//   { name: "cherries", type: "fruit", quantity: 5 },
//   { name: "fish", type: "meat", quantity: 22 },
// ];

// console.log(groupBy(inventory, typeCheck));
