"use strict";
function processInput(value) {
    if (typeof value == "string") {
        console.log("string: " + value);
    }
    else if (typeof value == "number") {
        console.log("number: " + value);
    }
    else if (typeof value == "boolean") {
        console.log("boolean: " + value);
    }
    else if (typeof value == null) {
        console.log("null: " + value);
    }
    else if (typeof value == undefined) {
        console.log("undefined: " + value);
    }
}
function isUser(value) {
    return (typeof value == "object" &&
        value !== null &&
        "id" in value &&
        "userName" in value &&
        typeof value.id == "number" &&
        typeof value.userName == "string");
}
function getArea(shape) {
    let area;
    switch (shape.kind) {
        case "circle":
            area = Math.PI * shape.radius ** 2;
            break;
        case "rect":
            area = shape.w * shape.h;
            break;
        default:
            const differnetType = shape;
            return differnetType;
    }
    return area;
}
//Test
processInput("hello");
processInput(2);
processInput(false);
processInput(null);
processInput(undefined);
let user_1 = {
    id: 1,
    userName: "Rida",
};
let user_2 = {
    id: 10,
};
console.log(isUser(user_1));
console.log(isUser(user_2));
let circle = {
    kind: "circle",
    radius: 10,
};
let rectangle = {
    kind: "rect",
    w: 10,
    h: 20,
};
console.log(getArea(circle));
console.log(getArea(rectangle));
