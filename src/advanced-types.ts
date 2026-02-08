// Advanced Types in TypeScript

// Union Types
function printId(id: number | string) {
  console.log("Your ID is:", id);
}

printId(101);
printId("202");

// Type Guards are demonstrated in type-assertions-guards.ts

function printLength(value: string | number) {
  if (typeof value === "string") {
    console.log("Length:", value.length);
  } else {
    console.log("Value:", value);
  }
}

printLength("Hello");
printLength(42);

// Intersection Types
interface Colorful {
  color: string;
}

interface Circular {
  radius: number;
}

type ColorfulCircle = Colorful & Circular;

let colorfulCircle: ColorfulCircle = {
  color: "red",
  radius: 10
};

console.log("Colorful Circle:", colorfulCircle);

// Type Aliases
type Point = {
  x: number;
  y: number;
};

type ID = number | string;

function printPoint(point: Point) {
  console.log(`Point: (${point.x}, ${point.y})`);
}

let myPoint: Point = { x: 10, y: 20 };
printPoint(myPoint);

// Literal Types
type CardinalDirection = "north" | "south" | "east" | "west";

function moveCardinal(direction: CardinalDirection) {
  console.log(`Moving ${direction}`);
}

moveCardinal("north");
// move("up"); // Error: "up" is not assignable to type 'CardinalDirection'

// Discriminated Unions
interface Square {
  kind: "square";
  size: number;
}

interface Rectangle {
  kind: "rectangle";
  width: number;
  height: number;
}

interface CircleShape {
  kind: "circle";
  radius: number;
}

type ShapeUnion = Square | Rectangle | CircleShape;

function area(shape: ShapeUnion): number {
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

// Mapped Types
type ReadonlyPoint = {
  readonly [K in keyof Point]: Point[K];
};

let readonlyPoint: ReadonlyPoint = { x: 1, y: 2 };
// readonlyPoint.x = 3; // Error: Cannot assign to 'x' because it is a read-only property

// Conditional Types
type IsString<T> = T extends string ? "yes" : "no";

type TypeA = IsString<string>;  // "yes"
type TypeB = IsString<number>;  // "no"

console.log("Is string types defined");

// Utility Types
interface Todo {
  title: string;
  description: string;
  completed: boolean;
}

type TodoPreview = Pick<Todo, "title" | "completed">;
type TodoInfo = Omit<Todo, "completed">;

let todoPreview: TodoPreview = { title: "Clean room", completed: false };
let todoInfo: TodoInfo = { title: "Clean room", description: "Clean your room" };

console.log("Todo Preview:", todoPreview);
console.log("Todo Info:", todoInfo);