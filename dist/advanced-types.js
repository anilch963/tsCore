"use strict";
// Advanced Types in TypeScript
// Union Types
function printId(id) {
    console.log("Your ID is:", id);
}
printId(101);
printId("202");
// Type Guards are demonstrated in type-assertions-guards.ts
function printLength(value) {
    if (typeof value === "string") {
        console.log("Length:", value.length);
    }
    else {
        console.log("Value:", value);
    }
}
printLength("Hello");
printLength(42);
let colorfulCircle = {
    color: "red",
    radius: 10
};
console.log("Colorful Circle:", colorfulCircle);
function printPoint(point) {
    console.log(`Point: (${point.x}, ${point.y})`);
}
let myPoint = { x: 10, y: 20 };
printPoint(myPoint);
function moveCardinal(direction) {
    console.log(`Moving ${direction}`);
}
moveCardinal("north");
function area(shape) {
    switch (shape.kind) {
        case "square":
            return shape.size * shape.size;
        case "rectangle":
            return shape.width * shape.height;
        case "circle":
            return Math.PI * shape.radius ** 2;
    }
}
console.log("Square area:", area({ kind: "square", size: 5 }));
console.log("Rectangle area:", area({ kind: "rectangle", width: 4, height: 6 }));
console.log("Circle area:", area({ kind: "circle", radius: 3 }));
let readonlyPoint = { x: 1, y: 2 };
console.log("Is string types defined");
let todoPreview = { title: "Clean room", completed: false };
let todoInfo = { title: "Clean room", description: "Clean your room" };
console.log("Todo Preview:", todoPreview);
console.log("Todo Info:", todoInfo);
