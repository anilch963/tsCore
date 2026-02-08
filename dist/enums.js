"use strict";
// Enums in TypeScript
// Numeric enums
var EnumDirection;
(function (EnumDirection) {
    EnumDirection[EnumDirection["Up"] = 1] = "Up";
    EnumDirection[EnumDirection["Down"] = 2] = "Down";
    EnumDirection[EnumDirection["Left"] = 3] = "Left";
    EnumDirection[EnumDirection["Right"] = 4] = "Right";
})(EnumDirection || (EnumDirection = {}));
console.log("Up:", EnumDirection.Up);
console.log("Down:", EnumDirection.Down);
// String enums
var EnumColor;
(function (EnumColor) {
    EnumColor["Red"] = "RED";
    EnumColor["Green"] = "GREEN";
    EnumColor["Blue"] = "BLUE";
})(EnumColor || (EnumColor = {}));
console.log("Red:", EnumColor.Red);
// Heterogeneous enums
var BooleanLikeHeterogeneousEnum;
(function (BooleanLikeHeterogeneousEnum) {
    BooleanLikeHeterogeneousEnum[BooleanLikeHeterogeneousEnum["No"] = 0] = "No";
    BooleanLikeHeterogeneousEnum["Yes"] = "YES";
})(BooleanLikeHeterogeneousEnum || (BooleanLikeHeterogeneousEnum = {}));
console.log("No:", BooleanLikeHeterogeneousEnum.No);
console.log("Yes:", BooleanLikeHeterogeneousEnum.Yes);
// Reverse mapping
var Enum;
(function (Enum) {
    Enum[Enum["A"] = 0] = "A";
})(Enum || (Enum = {}));
let a = Enum.A;
let nameOfA = Enum[a];
console.log("A:", a, "Name of A:", nameOfA);
let directions = [0 /* Directions.Up */, 1 /* Directions.Down */, 2 /* Directions.Left */, 3 /* Directions.Right */];
console.log("Directions:", directions);
// Using enums in functions
function moveDirection(direction) {
    switch (direction) {
        case EnumDirection.Up:
            console.log("Moving up");
            break;
        case EnumDirection.Down:
            console.log("Moving down");
            break;
        case EnumDirection.Left:
            console.log("Moving left");
            break;
        case EnumDirection.Right:
            console.log("Moving right");
            break;
    }
}
moveDirection(EnumDirection.Up);
moveDirection(EnumDirection.Right);
