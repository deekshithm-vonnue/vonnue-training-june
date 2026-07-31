abstract class Shape {
  abstract area(): number;
  abstract perimeter(): number;
  describe() {
    console.log("This is shape abstract class");
  }

  static create(type: "circle" | "rect" | "triangle", ...args: number[]) {
    switch (type) {
      case "circle":
        return new Circle(...(args as [number]));

      case "rect":
        return new Rectangle(...(args as [number,number]));

      case "triangle":
        return new Triangle(...(args as [number,number,number]));

      default:
        const _exhaustiveCheck: never = type;
        return _exhaustiveCheck;
    }
  }
}

class Circle implements Shape {
  constructor(private radius: number) {}
  area(): number {
    return Math.PI * this.radius ** 2;
  }
  perimeter(): number {
    return 2 * Math.PI * this.radius;
  }
  describe(): void {
    console.log("This is a circle.");
  }
}

class Rectangle implements Shape {
  constructor(
    private l: number,
    private w: number,
  ) {}
  area(): number {
    return this.l * this.w;
  }
  perimeter(): number {
    return 2 * (this.l + this.w);
  }
  describe(): void {
    console.log("This is a rectangle");
  }
}

class Triangle implements Shape {
  constructor(
    private a: number,
    private b: number,
    private c: number,
  ) {}

  area(): number {
    let s = (this.a + this.b + this.c) / 2;
    console.log(s);
    return Math.sqrt(s * (s - this.a) * (s - this.b) * (s - this.c));
  }

  perimeter(): number {
    return this.a + this.b + this.c;
  }
  describe(): void {
    console.log("This is a rectangle");
  }
}

// <--------------------------------------Test--------------------------------->

//Cannot create a instance of abstract class
// const circle =  new Shape()

console.log("---------Circle---------");
const circle = Shape.create("circle", 10);
console.log("Area: " + circle.area());
console.log("Perimeter: " + circle.perimeter());

console.log("---------Rectangle---------");
const rect = Shape.create("rect", 10, 20);
console.log("Area: " + rect.area());
console.log("Perimeter: " + rect.perimeter());

console.log("---------Triangle---------");
const tri = Shape.create("triangle", 10, 20, 20);
console.log("Area: " + tri.area());
console.log("Perimeter: " + tri.perimeter());
