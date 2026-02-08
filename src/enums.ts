// Enums in TypeScript

// Numeric enums
enum EnumDirection {
  Up = 1,
  Down,
  Left,
  Right
}

console.log("Up:", EnumDirection.Up);
console.log("Down:", EnumDirection.Down);

// String enums
enum EnumColor {
  Red = "RED",
  Green = "GREEN",
  Blue = "BLUE"
}

console.log("Red:", EnumColor.Red);

// Heterogeneous enums
enum BooleanLikeHeterogeneousEnum {
  No = 0,
  Yes = "YES"
}

console.log("No:", BooleanLikeHeterogeneousEnum.No);
console.log("Yes:", BooleanLikeHeterogeneousEnum.Yes);

// Reverse mapping
enum Enum {
  A
}

let a = Enum.A;
let nameOfA = Enum[a];
console.log("A:", a, "Name of A:", nameOfA);

// Const enums
const enum Directions {
  Up,
  Down,
  Left,
  Right
}

let directions = [Directions.Up, Directions.Down, Directions.Left, Directions.Right];
console.log("Directions:", directions);

// Using enums in functions
function moveDirection(direction: EnumDirection) {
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