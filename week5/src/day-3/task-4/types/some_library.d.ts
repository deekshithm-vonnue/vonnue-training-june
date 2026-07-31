declare module "#some_library" {
  export function getSum(num_1: number, num_2: number): number;
  export let quantity: number;
  export const minValue: number;
  export interface mathLib {
    subtract(x: number, y: number): number;
  }
}
