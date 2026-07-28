type AnyFunction = (...args: number[]) => number;

interface MyCache {
  [key: string]: number;
}
function memorize(func: AnyFunction): (...args: number[]) => number {
  const cache: MyCache = {};
  return (...args: Array<number>) => {
    console.log(cache);
    let strKey: string = args.join(",");
    if (!cache[strKey]) {
      console.log("adding tp cache");
      cache[strKey] = func(...args);
    }
    console.log("fecthing from cache!");
    return cache[strKey];
  };
}

//Test
const adding = (...args: number[]): number => {
  return args.reduce((s, e) => {
    return (s += e);
  }, 0);
};

const memorizeAdding = memorize(adding);
console.time("firstTime");
memorizeAdding(1, 2, 3);
console.timeEnd("firstTime");
console.time("secondTime");
memorizeAdding(1, 2, 3);
console.timeEnd("secondTime");
