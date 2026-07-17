// //build chunk function
function chunk(arr, size) {
  let chunkarray = [];

  if(size<=0){
    throw new Error("You must have chunkSize atleast 1")
  }
  for (let i = 0; i < arr.length; i += size) {
    let chunk = arr.slice(i, i + size);
    chunkarray.push(chunk);
  }
  return chunkarray;
}

module.exports =chunk
// const array = [1, 2, 3, 8, 8];
// const chunkarray = chunk(array, chunksize);
// console.log(chunkarray);