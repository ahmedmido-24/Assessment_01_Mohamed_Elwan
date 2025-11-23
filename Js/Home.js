
// Assignment

// 1. Convert the string "123" to a number and add 7. (0.5 Grade)
// let str = "123";
// let num = Number(str);
// let result = num + 7;
// console.log(result); // Output: 130

//-----------------------------------------------

// Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)
// • Input Example: 0
// • Output Example: "Invalid"

// Falsy values (0, "", null, undefined, NaN, false).

// function checkFalsy(value) {
//   if (value) {
//     return `truth valid value`;
//   } else {
//     return `falsy Invalid value`;
//   }
// }

// let check = 500;
// console.log(checkFalsy(check));

//-----------------------------------------------

// Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
// • Output Example:1, 3, 5, 7, 9

// for (let i = 1; i <= 10; i = i + 2) {
//   console.log(i);
// }
//OR----
// for (let r = 1; r <= 10; r++) {
//   if(r % 2 === 0){
//     continue;
//   }
//   console.log(r);
// }

//-----------------------------------------------

// Create an array of numbers and return only the even numbers using filter method. (0.5 Grade)
// • Input Example: [1, 2, 3, 4, 5]
// • Output Example: [2,4]

// let arr = [1, 2, 3, 4, 5];

// console.log(arr.filter((num) => num % 2 === 0));

//-----------------------------------------------

// Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
// • Input Example: [1, 2, 3], [4, 5, 6]
// • Output Example: [1, 2, 3, 4, 5, 6]

// let a = [1, 2, 3];
// let b = [4, 5, 6];

// console.log([...a, ...b]);

//-----------------------------------------------

// Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday). (0.5 Grade)
// • Input Example: 2
// • Output Example: “Monday”
// let dayNumber = 0;

// switch (dayNumber) {
//   case 1:
//     console.log("Good morning Today is Sunday");
//     break;
//   case 2:
//     console.log("Good morning Today is Monday");
//     break;
//   case 3:
//     console.log("Good morning Today is Tuesday");
//     break;
//   case 4:
//     console.log("Good morning Today is Wednesday");
//     break;
//   case 5:
//     console.log("Good morning Today is Thursday");
//     break;
//   case 6:
//     console.log("Good morning Today is Friday");
//     break;
//   case 7:
//     console.log("Good morning Today is Saturday");
//     break;
//   default:
//     console.log("Invalid day number. welcome to Mars");
//     break;
// }

//-----------------------------------------------

// Create an array of strings and return their lengths using map method (0.5 Grade)
// • Input: ["a", "ab", "abc"]
// • Output Example: [1, 2, 3]

// let exude = ["a", "ab", "abc"];

// console.log(exude.map((str) => str.length));

//-----------------------------------------------

// Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)
// • Input Example: 15
// • Output Example: “Divisible by both”

// function checkDiv(number) {

//   if (number % 3 === 0 && number % 5 === 0) {
//     console.log("Divisible by both");
//   } else {
//     console.log("Not divisible by both");
//   }
// }

// checkDiv(15);
// checkDiv(10);

//-----------------------------------------------

// Write a function using arrow syntax to return the square of a number (0.5 Grade)
// • Input Example: 5
// • Output Example: 25

//  sum = (num) => num * num;

// console.log(sum(5));

//-----------------------------------------------

// 10.Write a function that destructure an object to extract values and returns a formatted string. (0.5 Grade)
// • Input Example: const person = {name: 'John', age: 25}
// • Output Example: 'John is 25 years old'

// let person = { name: "John", age: 25, city: "New York", country: "USA" };

// function data({ name, age, ...otherData }) {
// console.log(`${name} is ${age} years old. Other data: ${JSON.stringify(otherData)}`);
// }

// data(person);

//-----------------------------------------------

// 11.Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
// • Input Example: 1, 2, 3, 4, 5
// • Output Example: 15

// let num = [1, 2, 3, 4, 5];

// function sum(...numbers) {
//   let total = 0;
//   for (const number of numbers) {
//     total += number;
//   }
//   return total;
// }
// console.log(sum(...num));

//-----------------------------------------------

// Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade)
// • Output Example: “Success”

// function delayed() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("Success");
//     }, 3000);
//   });
// }

// delayed().then((message) => {
//   console.log(message);
// });

//-----------------------------------------------

// Write a function to find the largest number in an array. (0.5 Grade)
// • Input Example: [1, 3, 7, 2, 4]
// • Output Example: 7

// let check = [1, 3, 7, 2, 4, 200, 500, 1000];

// function findLargest(arr) {
//   let largest = arr[0];

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > largest) {
//       largest = arr[i];
//     }
//   }
//   return largest;
// }

// console.log(findLargest(check));

//-----------------------------------------------

// Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)
// • Input Example: name: "John", age: 30}
// • Output Example: ["name", "age"]

// const person = { name: "John", age: 30, city: "Egypt" };

// function personValues(obj) {
//   return Object.values(obj);
// }
// console.log(personValues(person));

//-----------------------------------------------

// 15. Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
// • Input: "The quick brown fox"
// • Output: ["The", "quick", "brown", "fox"]

// let str = "The quick brown fox";

// console.log(str.split(" "));

//-----------------------------------------------

// 1. What is the difference between forEach and for...of? When would you use each? (0.5 Grade)
/*
`forEach` is a method on the Array prototype, while `for...of` is a modern iteration statement for iterable objects (like Arrays, Strings, Maps, etc.).

Key Differences:
- Control Flow: You cannot use `break` or `continue` to exit or skip iterations in a `forEach` loop. With `for...of`, you can.
- Async/Await: `for...of` works well with `async/await`, as it will pause the loop for each promise to resolve. `forEach` does not wait for promises and will execute them all in parallel.
- Iterables: `for...of` can be used on any iterable object (e.g., strings, NodeLists), whereas `forEach` is exclusive to arrays.

When to use each:
- Use `forEach` for simple, synchronous operations on every element of an array where you don't need to break out of the loop.
- Use `for...of` when you need more control (like `break`), when iterating over non-array iterables, or when dealing with asynchronous code inside the loop.
*/

// 2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples. (0.5 Grade)

/*
Hoisting is JavaScript's behavior of moving variable and function declarations to the top of their scope before code execution.
- `var` variables are hoisted and initialized with `undefined`.
  console.log(myVar);
  var myVar = 5;

- `let` and `const` are hoisted but not initialized. This creates the Temporal Dead Zone (TDZ).

The Temporal Dead Zone (TDZ) is the period from the start of a block until a `let` or `const` variable is declared. Accessing the variable within the TDZ results in a `ReferenceError`.

  // console.log(myLet); 
  let myLet = 10;
*/

// 3. What are the main differences between == and ===? (0.5 Grade)

/*
The main difference is that `===` checks for both value and type, while `==` only checks for value after performing type coercion.

- `==` (Loose Equality): Converts operands to the same type before making the comparison.
  console.log(5 == "5");  
  console.log(0 == false); 

- `===` (Strict Equality): Returns `false` if the types are different. No type coercion is performed. It is generally safer and more predictable.
  console.log(5 === "5");   
  console.log(0 === false); 
*/

// 4. Explain how try-catch works and why it is important in async operations. (0.5 Grade)

/*
`try...catch` is a statement used for error handling.
- The `try` block contains code that might throw an error.
- The `catch` block contains code that executes if an error occurs in the `try` block.

It is crucial for async operations (like Promises with `async/await`) because they can fail for external reasons (e.g., network failure). `try...catch` provides a clean way to handle these potential rejections.

async function fetchData() {
  try {
    let response = await fetch('https://api.example.com/data'); 
    let data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Failed to fetch data:", error); 
  }
}
*/

// 5. What’s the difference between type conversion and coercion? Provide examples of each. (0.5 Grade)
/*
Both refer to converting a value from one type to another, but the distinction is about intent.

- Type Conversion (Explicit): This is when a developer intentionally converts a type. It's explicit and clear in the code.
  let str = "123";
  let num = Number(str);

- Type Coercion (Implicit): This is when JavaScript automatically converts a type behind the scenes, such as during an operation.

//////////////////////////////////********************************************************************** */