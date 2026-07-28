import { getSum, minValue } from "#some_library";

let sum = getSum(10, 20);
console.log(sum);

if (sum > minValue) console.log("greater value");

//satisfies operator allows you to validate that an expression matches a specific type without changing inferred type
const palette = { primary: "#0D9488" } satisfies Record<string, string>;
