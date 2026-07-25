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

module.exports = groupBy;
module.exports.typeCheck = typeCheck;

