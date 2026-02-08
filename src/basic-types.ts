// Basic Types in TypeScript

// String
let personName: string = "John Doe";
console.log("Name:", personName);

// Number
let age: number = 30;
console.log("Age:", age);

// Boolean
let isStudent: boolean = false;
console.log("Is Student:", isStudent);

// Array
let hobbies: string[] = ["reading", "coding", "gaming"];
console.log("Hobbies:", hobbies);

// Tuple
let person: [string, number] = ["Alice", 25];
console.log("Person:", person);

// Enum
enum BasicColor {
  Red,
  Green,
  Blue
}
let favoriteColor: BasicColor = BasicColor.Blue;
console.log("Favorite Color:", favoriteColor);

// Any
let randomValue: any = "anything";
randomValue = 42;
console.log("Random Value:", randomValue);

// Void
function logMessage(message: string): void {
  console.log(message);
}
logMessage("Hello, TypeScript!");

// Null and Undefined
let nullValue: null = null;
let undefinedValue: undefined = undefined;
console.log("Null:", nullValue, "Undefined:", undefinedValue);

// Never
function throwError(message: string): never {
  throw new Error(message);
}
// throwError("This will never return"); // Uncomment to see

// Object
let user: object = { name: "Bob", age: 35 };
console.log("User:", user);