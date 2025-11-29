///////////////////////////////part one///////////////////////////
//1. Convert the string "123" to a number and add 7. , Output Example: 130
// 1) Using Number()
// const result1 = Number("123") + 7;
// console.log("Using Number():", result1); // 130

// // 2) Using the unary + operator
// const result2 = +"123" + 7;
// console.log("Using unary +:", result2); // 130

// // 3) Using parseInt (with radix)
// const result3 = parseInt("123", 10) + 7;
// console.log("Using parseInt():", result3); // 130
/*^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^*/
// 2. Check if the given variable is falsy and return "Invalid" if it is. , Input Example: 0 ,Output Example: "Invalid"
// function checkFalsy(value) {
//     if (!value) {
//         return "Invalid";
//     }
//     // return "Valid";
// }
// console.log(checkFalsy(0));
// console.log(checkFalsy(null));
// console.log(checkFalsy(undefined));
// console.log(checkFalsy("hi soso"));
/*^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^*/
// 3.Use for loop to print all numbers between 1 and 10, skipping even numbers using continue  ,Output Example:1, 3, 5, 7, 9
// for (let i = 1; i < 10; i++) {
//     if (i % 2 === 0) continue;
//     console.log(i);
// }
/*^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^*/
//4.Create an array of numbers and return only the even numbers using filter method. , Input Example: [1, 2, 3, 4, 5] , Output Example: [2,4]
// const number = [1, 2, 3, 4, 5, 6];
// const evenNumbers = number.filter((number) => number % 2 === 0);
// console.log(evenNumbers);
/*^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^*/
//5.Use the spread operator to merge two arrays, then return the merged array. , Input Example: [1, 2, 3], [4, 5, 6] , Output Example: [1, 2, 3, 4, 5, 6]
// const array1 = [1, 2, 3];
// const array2 = [4, 5, 6];
// const mergedArray = [...array1, ...array2];
// console.log(mergedArray);
/*^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^*/
//6.Use a switch statement to return the day of the week given a number (1 = Sunday …., 7 = Saturday).,Input Example: 2 , Output Example: “Monday”
// function getDayOfWeek(dayNumber) {
//     let dayName;
//     switch (dayNumber) {
//         case 1:
//             dayName = "Sunday";

//             break;
//         case 2:
//             dayName = "monday";
//             break;

//         case 3:
//             dayName = "Tuesday";
//             break;
//         case 4:
//             dayName = "Wednesday";
//             break;
//         case 5:
//             dayName = "Thursday";
//             break;
//         case 6:
//             dayName = "Friday";
//             break;
//         case 7:
//             dayName = "Saturday";
//             break;

//         default:
//             dayName = "Invalid day number";
//             break;
//     }
//     return dayName;
// }
// console.log(getDayOfWeek(2));
/*^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^*/
//7. Create an array of strings and return their lengths using map method   , Input: ["a", "ab", "abc"] ,Output Example: [1, 2, 3]
// const strings = ["a", "abc", "abcd"];
// console.log(strings.map((str) => str.length));
/*^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^*/
//8. Write a function that checks if a number is divisible by 3 and 5.,Input Example: 15 , Output Example: “Divisible by both”
// function checVisibility(num) {
//     if (num % 3 === 0 && num % 5 === 0) {
//         return "Divisible by both";
//     } else {
//         return "Not divisible by both";
//     }
// }
// console.log(checVisibility(15));
/*^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^*/
//9. Write a function using arrow syntax to return the square of a number, Input Example: 5 ,Output Example: 25
// const square = (num) => num * num;
// console.log(square(5));
/*^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^*/
//10.Write a function that destructures an object to extract values and returns a formatted string.  ,Input Example: const person = {name: 'John', age: 25} ,Output Example: 'John is 25 years old'
// const person = { Name: "sohaila", age: 22 };

// function formatPerson({ Name, age }) {
//     return `${Name} is ${age}years old`;
// }
// console.log(formatPerson(person));
//anthor solution
// function formatPersonInfo(person) {
//   const { name, age } = person;
//   return `${name} is ${age} years old`;
// }
// const person = { name: 'John', age: 25 };
// console.log(formatPersonInfo(person));
/*^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^*/
//11.Write a function that accepts multiple parameters (two or more) and returns their sum.,Input Example: 1, 2, 3, 4, 5 ,Output Example: 15
// function sum(...numbers) {
//     let total = 0;
//     for (let num of numbers) {
//         total += num;
//     }
//     return total;
// }
// console.log(sum(1, 2, 3, 4));
/*^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^*/
//12.Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. , Output Example: “Success”
// function delayedSuccess() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("success");
//         }, 3000);
//     });
// }
// console.log('Waiting for promise to resolve...');
// delayedSuccess().then((message) => console.log(message));
/*^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^*/
//13.Write a function to find the largest number in an array.,Input Example: [1, 3, 7, 2, 4] ,Output Example: 7
// function findLargestNumber(arr) {
//     if (!arr || arr.length === 0) return undefined;
//     return Math.max(...arr);
// }
// console.log(findLargestNumber([1, 2, 3, 4, 5, 7]));
/*^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^*/
//14. Write a function that takes an object and returns an array containing only its keys,Input Example: {name: "John", age: 30} , Output Example: ["name", "age"]
// function getObjectKey(obj) {
//     return Object.keys(obj);
// }
// console.log(getObjectKey({ Name: "sohila", age: 22 }));
/*^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^*/
//15.Write a function that splits a string into an array of words based on spaces. ,Input: "The quick brown fox" ,Output: ["The", "quick", "brown", "fox"]
// function splitsStringToWords(str) {
//     return str.split(" ");
// }
// console.log(splitsStringToWords("The quick brown fox"));
////////////////////////////////////////////part two////////////////////////////////////
//1. What is the difference between forEach and for...of? When would you use each?

// forEach:

// What it is: An array method that executes a provided callback function once for each array element.
// Best for: Simple iteration over arrays when you want to perform an action on each element and don't need to stop early or return a new array.
// Key limitation: Cannot use break or continue.
// for...of:

// What it is: A loop statement for iterating over the values of any iterable object (arrays, strings, maps, sets, etc.).
// Best for: Iterating over various iterable types, and when you need to use break or continue to control loop flow.
// Key feature: Allows break and continue.
/*^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^*/
//2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples
// Hoisting: JavaScript moves variable and function declarations to the top of their scope before execution.

// var and function declarations: Hoisted and initialized (functions fully, var to undefined), so you can use them before their declaration in code.
// let and const: Declarations are hoisted, but not initialized.
// Temporal Dead Zone (TDZ): The period for let and const variables from the start of their scope until their declaration line is executed. During the TDZ, trying to access these variables results in a ReferenceError. It prevents using let/const before they're declared and initialized.
/*^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^*/
//3. What are the main differences between == and ===?
// == (Loose Equality):

// Compares: Values after performing type coercion (JavaScript tries to convert types to match).
// Result: Can lead to unexpected true results due to implicit conversions (e.g., 1 == "1" is true).
// Use: Generally avoid due to unpredictability.
// === (Strict Equality):

// Compares: Values and types, without type coercion.
// Result: More predictable; if types differ, it's immediately false (e.g., 1 === "1" is false).
// Use: Recommended for most comparisons to ensure type safety and avoid bugs.
/*^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^*/
//4. Explain how try-catch works and why it is important in async operations.
// try: Code that might throw an error goes here.
// catch (error): If an error occurs in try, this block executes, receiving the error object.
// finally (optional): Always runs, regardless of error, for cleanup.
// Importance in Async Operations (especially with async/await):

// Handles Promise Rejections: try-catch can directly catch errors (rejections) from await calls in async functions, making async error handling feel like sync error handling.
// Prevents Unhandled Rejections: Ensures that asynchronous errors are explicitly managed, preventing crashes or silent failures in your application.
// Centralized & Readable: Provides a clear, single place to manage potential failures in asynchronous workflows.
/*^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^*/
//5. What’s the difference between type conversion and coercion? Provide examples of each.
// Type Conversion (Explicit):

// What: Programmer deliberately changes a value's type.
// How: Using specific functions like Number(), String(), Boolean(), parseInt(), parseFloat(), or toString() method.
// Example: Number("123") results in 123 (a number).
// Control: High.
// Type Coercion (Implicit):

// What: JavaScript automatically changes a value's type during an operation.
// How: Occurs when operators (+, -, ==) or language constructs (if statements) involve different types.
// Example: "5" + 5 results in "55" (a string) because 5 is coerced to "5".
// Control: Low; can be surprising.
// Key Difference: Conversion is intentional; Coercion is automatic. Prefer explicit conversion for clarity