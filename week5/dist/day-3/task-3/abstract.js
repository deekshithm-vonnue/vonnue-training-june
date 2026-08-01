class Shape {
    describe() {
        console.log("This is shape abstract class");
    }
    static create(type, ...args) {
        switch (type) {
            case "circle":
                return new Circle(...args);
            case "rect":
                return new Rectangle(...args);
            case "triangle":
                return new Triangle(...args);
            default:
                const _exhaustiveCheck = type;
                return _exhaustiveCheck;
        }
    }
}
class Circle {
    radius;
    constructor(radius) {
        this.radius = radius;
    }
    area() {
        return Math.PI * this.radius ** 2;
    }
    perimeter() {
        return 2 * Math.PI * this.radius;
    }
    describe() {
        console.log("This is a circle.");
    }
}
class Rectangle {
    l;
    w;
    constructor(l, w) {
        this.l = l;
        this.w = w;
    }
    area() {
        return this.l * this.w;
    }
    perimeter() {
        return 2 * (this.l + this.w);
    }
    describe() {
        console.log("This is a rectangle");
    }
}
class Triangle {
    a;
    b;
    c;
    constructor(a, b, c) {
        this.a = a;
        this.b = b;
        this.c = c;
    }
    area() {
        let s = (this.a + this.b + this.c) / 2;
        console.log(s);
        return Math.sqrt(s * (s - this.a) * (s - this.b) * (s - this.c));
    }
    perimeter() {
        return this.a + this.b + this.c;
    }
    describe() {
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
export {};
//# sourceMappingURL=abstract.js.map