// ==========================
// ES6 Examples in One File
// ==========================

// 1. let and const
let name = "Abdul";
const country = "UK";
name = "Moalim";
console.log("1️⃣ Let & Const:", name, country);

// 2. Arrow Functions
const add = (a, b) => a + b;
console.log("2️⃣ Arrow Function:", add(5, 3));

// 3. Template Literals
let age = 25;
console.log(`3️⃣ Template Literal: My name is ${name} and I am ${age} years old.`);

// 4. Default Parameters
function greet(user = "Guest") {
  return `Hello, ${user}!`;
}
console.log("4️⃣ Default Params:", greet(), greet("Abdul"));

// 5. Destructuring
let numbers = [10, 20, 30];
let [x, y, z] = numbers;
console.log("5️⃣ Array Destructuring:", x, y, z);

let person = { name: "Abdul", age: 25, city: "London" };
let { name: personName, city } = person;
console.log("5️⃣ Object Destructuring:", personName, city);

// 6. Spread Operator
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let combined = [...arr1, ...arr2];
console.log("6️⃣ Spread Operator (Arrays):", combined);

let clone = { ...person, country: "UK" };
console.log("6️⃣ Spread Operator (Objects):", clone);

// 7. Rest Parameters
function sum(...nums) {
  return nums.reduce((total, n) => total + n, 0);
}
console.log("7️⃣ Rest Params:", sum(1, 2, 3, 4, 5));

// 8. Classes
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  greet() {
    return `Hi, I am ${this.name} and I am ${this.age} years old.`;
  }
}
let abdul = new Person("Abdul", 25);
console.log("8️⃣ Class:", abdul.greet());

// 9. Promise
let fetchData = new Promise((resolve, reject) => {
  let success = true;
  if (success) {
    resolve("✅ Data loaded successfully!");
  } else {
    reject("❌ Error loading data.");
  }
});

fetchData
  .then(response => console.log("9️⃣ Promise:", response))
  .catch(error => console.log("9️⃣ Promise:", error));
