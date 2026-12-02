// TODO: Create a function that validates user input

function validateUserInput(name, surname, age){
  if (typeof name !== 'string' || name.trim() === ''){
    throw new Error('Invalid name: Name cannot be empty and must be a string.');
  }
  if (typeof surname !== 'string' || surname.trim() === ''){
    throw new Error('Invalid surname: Surname cannot be empty and must be a string.');
  }
  if (typeof age !== 'number' || isNaN(age) || age < 0 || age > 110){
    throw new Error('Invalid age: Age must be a number between 0 and 110.');
  }
  return true;
}

function testValidateInput(name, surname, age) {
  try{
    validateUserInput(name, surname, age);
    console.log('Valid input for:' + name + ' ' + surname + ' ' + age);
  } catch (error){
    console.log('Validation failed '+ error.message);
  }
  finally{
    console.log('Validation process completed.');
  }
}

testValidateInput('Luke', 'Angels', 12);
testValidateInput('Grim', 'Jantjies', 16);
testValidateInput('Luke', 'Angels', 120);

// TODO: Create a function that demonstrates multiple error types

function demonstrateTypesofError(type){
  try {
    if (type === "reference") {
      console.log(nonExistentVariable);
    }
    else if (type === "syntax") {
      JSON.parse("{ invalidJson: }");
    }
    else if (type === "range") {
      let list = new Array(-1);
    }
    else if (type === "type") {
      let num = 6;
      num();
  }
  else if (type === "custom") {
    throw new Error("This is a custom error.");
  }
  else {
    console.log("No error type specified for: " + type);
  }
} 
  catch (error) {
    if (error instanceof ReferenceError) {
      console.log("ReferenceError caught: " + error.message);
    } 
    else if (error instanceof SyntaxError) {
      console.log("SyntaxError caught: " + error.message);
    }
    else if (error instanceof RangeError) {
      console.log("RangeError caught: " + error.message);
    }
    else if (error instanceof TypeError) {
      console.log("TypeError caught: " + error.message);
    }
    else {
      console.log(error.name + " caught: " + error.message);  
    } 
  }
  finally {
      console.log("Error handling demonstration completed for: " + type);
    }
}

demonstrateTypesofError("reference");
demonstrateTypesofError("syntax");
demonstrateTypesofError("range");
demonstrateTypesofError("type");
demonstrateTypesofError("custom");


// TODO: Create a collection of helper functions for string manipulation

function capitalize(text) {
  if (typeof text !== 'string') {
    throw new Error('Invalid input: Input must be a string.');
  }
  if (text === '') {
    return text;
  }
  return text.charAt(0).toUpperCase() + text.slice(1).toLocaleLowerCase();
}

function reverseString(text) {
  if (typeof text !== 'string') {
    throw new TypeError('reverseString needs a string');
  }
  return text.split('').reverse().join('');
}

function countVowels(text) {
  if (typeof text !== 'string') {
    throw new TypeError('countVowels needs a string');
  }
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    if ('aeiou'.includes(text[i].toLowerCase())) {
      count++;
    }
  }
  return count;
}

function isPalindrome(text) {
  if (typeof text !== 'string') {
    throw new TypeError('isPalindrome needs a string');
  }
  let cleaned = text.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === reverseString(cleaned);
}


console.log(capitalize("viveen"));
console.log(reverseString("lame"));
console.log(countVowels("Onomatopoeia"));
console.log(isPalindrome("civic deed"));

try {
  capitalize(123);
} catch (error) {
  console.log('String helper error: ' + error.message);
}

// TODO: Create helper functions for array operations

function checkArray(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError('Input must be an array');
  }
  if (arr.length === 0) {
    throw new Error('Array cannot be empty');
  }
}

function sumArray(arr) {
  checkArray(arr);
  let total = 0
  for (let i = 0; i < arr.length; i++) {
    total = total + arr[i];
  }
  return total;
}

function averageArray(arr) {
  checkArray(arr);
  return sumArray(arr) / arr.length;
}

function findLargest(arr) {
  checkArray(arr);
  let largest = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }
  return largest;
}

function removeDuplicates(arr) {
  checkArray(arr);
  return [...new Set(arr)];
}

function sortNumbers(arr) {
  checkArray(arr);
  return [...arr].sort(function (a, b) {
    return a - b;
  });
}

let numbers = [3, 8, 15, 3, 29, 54, 8, 12];
console.log('Sum: ' + sumArray(numbers));
console.log('Average: ' + averageArray(numbers));
console.log('Largest: ' + findLargest(numbers));
console.log('No duplicates: ' + removeDuplicates(numbers));
console.log('Sorted: ' + sortNumbers(numbers));

try {
  sumArray('not an array');
} catch (error) {
  console.log('Array helper error: ' + error.message);
}

try {
  findLargest([]);
} catch (error) {
  console.log('Array helper error: ' + error.message);
}