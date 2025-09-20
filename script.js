// Error 1:
let message = 'Welcome to the debugging exercise!';
console.log(message); 

// Error 2: 
console.log(document);

// In JavaScript EVERYTHING IS AN OBJECT
/* We have ways of accessing elements of the document - These are all functions
  1. getElementById
  2. getElementsByClassName
  3. getElementsByTagName
  4. querySelector -> Allows me to get elements by their attributes in html
  5. querySelectorAll
*/

let button = document.querySelector('#actionButton'); 

console.log('Button#actionButton', button);

button.addEventListener('click', eventHandler); 

// Error 3: 
function eventHandler() {
  console.log('Button clicked');
  displayOutput();
}

// Error 4: 
function displayOutput() {
  let output = document.querySelector('#output'); 
  output.innerText = 'You clicked the button!';
}

let localMessage = 'Initial message';

// Error 6: Missing variable scope
function updateMessage() {
  localMessage = 'Updated message';
}

updateMessage();
console.log(localMessage); 

// Error 7:
document.getElementById('testButton').addEventListener('click', testFunction());

function testFunction() {
  console.log('Test function executed');
}

// Error 8:
let number1 = 10;
let number2 = 5;
console.log('Sum is: ' + (number1 - number2));

// Error 9: 
let nullVar = null;
console.log(nullVar);

// Error 10:
let caseSensitiveVar = 'Case matters';
console.log(caseSensitiveVar);

// Error 11:
let importantData =
  "This string must be logged to the console. It's important!";
console.log(importantData);

// Error 12: 
// This is not defined
// tryToCallFunction();

// Error 13:
let user = {
  name: 'Alice',
  age: 18
};

console.log(user.name)

// Error 14: 
let someNumber = 123;
console.log(someNumber); 

let textToUpper = 'something to upper';
console.log(textToUpper.toUpperCase());

// Error 15: 
/* There are just 3 type of variables
  1. let -> 
  2. var -> for variables that its value can be update
  3. const -> values that cannot be changed
*/
// let numbers = 123;
// let strings = "asdfasdf";
// let booleans = true;
// let nulls = null;
// let undefineds = undefined;
// let objets = {};
// let arrays = [];

let greeting = "Hello, world!";

// Error 16: 
for (let i = 0; i < 5; i++) {
  console.log(i);
}

// Error 17:
let five = '5';

if (five === 5) {
  console.log('Five is equal to 5'); // This one should be logged
} else {
  console.log('Five is not equal to 5'); 
}

// Error 18:
Array.prototype.push = function() {
  console.log('Array push method is overwritten');
};
let numbers = [];
numbers.push(1);
console.log(numbers);

// Error 19:
x = 5;
console.log(x);

// Error 20:
let myString = 'Hello World';
console.log(myString);

let myStringObject = {
  text1: "Goodbye World"
};

console.log(myStringObject.text1);
