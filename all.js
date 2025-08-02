// find the sum of all digit of an number
const sumOfDigit = (number) => {
  let sum = 0;
  let newArrNum = number.toString().split("");
  for (let i = 0; i < newArrNum.length; i++) {
    sum = sum + Number(newArrNum[i]);
  }
  return sum;
};
console.log(sumOfDigit(123));

// Find the product of digits of a number.
// 456 = 4*5*6 = 120

const productOfDigit = (number) => {
  const newArrNum = number.toString().split("");

  let product = 1;

  // for (let i = 0; i < newArrNum.length; i++) {
  //   product *= parseInt(newArrNum[i]);
  // }
  newArrNum.map((digit) => (product *= Number(digit)));
  return product;
};
console.log(productOfDigit(56));

// Find the Greatest Common Divisor (GCD) of two numbers.
// gcd (24,36) => 24 (1,2,3,4,6,8,12,24) => 36(1,2,3,4,9,12,18,36)  // Answer is 12
// gcd(18,27) => 18(1,2,3,6,9,18) => 27(1,3,9,27)
// gcd(48,18) = 6

// gcd(a,b) = gcd(b, a%b)

const gcd = (a, b) => {
  return b === 0 ? a : gcd(b, a % b);
};
console.log(gcd(24, 36));
console.log(gcd(48, 18));
console.log(gcd(18, 27));

// Check if a number of string palindrome or not
// madam // rama // nitin

// Check if a string is palindrome or not
// madam dad

const isPalindrome = (str) => {
  // let rev = "";
  // for (let i = str.length - 1; i >= 0; i--) {
  //   rev += str[i];
  // }

  // return rev === str;

  return str === str.split("").reverse().join("");
};

console.log(isPalindrome("dad"));
console.log(isPalindrome("nitin"));
console.log(isPalindrome("father"));

//   return decimal.toString(2);
// };
// console.log(decimalToBinary(10));

function decimalToBinary(decimal) {
  let binary = "";
  for (; decimal > 0; decimal >>= 1) {
    binary = (decimal & 1) + binary;
  }
  return binary || "0";
}

const num1 = 32;
const Result = decimalToBinary(num1);
console.log(Result);
// Write a function decimal to binary

// Using unsigned right shift >>> operator
// const decimalToBinary
//  = (decimal) => {
//   return (decimal >>> 0).toString(2);
// };
// console.log(binaryToDecimal(10));

// Using loop and string concatenation

// const binaryToDecimal = (decimal) => {
//   let binary = "";
//   while (decimal > 0) {
//     binary = (decimal % 2) + binary;
//     decimal = Math.floor(decimal / 2);
//   }
//   return binary;
// };
// console.log(binaryToDecimal(11));

// Using toString(2) method

// const binaryToDecimal = (decimal) => {
//   return decimal.toString(2);
// };
// console.log(binaryToDecimal(10));

// Using array and map method

// const decimalToBinary = (decimal) => {
//   let arr = [];

//   for (; decimal > 0; decimal = Math.floor(decimal / 2)) {
//     arr.unshift(decimal % 2);
//   }
//   return arr.join("");
// };
// console.log(decimalToBinary(100));

// Using bitwise operations and an array
const decimalToBinary = (decimal) => {
  if (decimal === 0) return "0";
  let arr = [];
  while (decimal > 0) {
    arr.push(decimal & 1);
    decimal = decimal >> 1;
  }

  return arr.reverse().join("");
};
console.log(decimalToBinary(10));

// Generate a random number between two numbers
const generateRandomNumber = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

console.log(generateRandomNumber(4000, 8888));

// binary to decimal

var binary = "1101000";
var digit = parseInt(binary, 2);
console.log(digit);

function binaryToDecimal(string) {
  let decimal = +0;
  let bits = +1;
  for (let i = 0; i < string.length; i++) {
    let currNum = +string[string.length - i - 1];
    if (currNum === 1) {
      decimal += bits;
    }
    bits *= 2;
  }
  console.log(decimal);
}

binaryToDecimal("100");

// find the ascii code of every character in js
const ascii = (str) => {
  for (let i = 0; i < str.length; i++) {
    console.log(str.charCodeAt(i));
  }
};

console.log(ascii("I love You"));

// How to check case of Letter in JavaScript
// using the function "toUpperCase()" or "toLowerCase()"
const checkCase = (character) => {
  if (character === character.toUpperCase()) {
    return "Uppercase";
  } else if (character === character.toLowerCase()) {
    return "Lowercase";
  } else {
    return "Mixed Case";
  }
};
console.log(checkCase("G"));
console.log(checkCase("g"));
console.log(checkCase("MinarHossain"));
// using regular expression

const checkCase = (character) => {
  return /[A-Z]/.test(character) ? "UpperCase" : "LowerCase";
};
console.log(checkCase("A"));
console.log(checkCase("a"));

// using ASCII value

function checkCase(str) {
  if (str.charCodeAt(0) >= 65 && str.charCodeAt(0) <= 90) {
    console.log("Letter is UpperCase");
  } else if (str.charCodeAt(0) >= 97 && str.charCodeAt(0) <= 122) {
    console.log("Letter is in lowerCase");
  }
}

checkCase("G");
checkCase("g");

console.log("about".charCodeAt());
// using localeCompare method
// using character method
// Count the number of vowels in a string. JavaScript programming

// using for of loop
const countVowels = (str) => {
  let count = 0;
  const vowels = "aeiouAEIOU";
  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
};
console.log(countVowels("i love js"));

// second way to count vowels
// using regular expression
function countVowels(str) {
  const matches = str.match(/[aeiou]/gi);
  return matches ? matches.length : 0;
}

// উদাহরণ:
console.log(countVowels("Hello World")); // Output: 3

// Third way to count vowels
// using reduce() and indexOf() method
function countVowels(str) {
  return [...str].reduce(
    (count, char) => ("aeiouAEIOU".includes(char) ? count + 1 : count),
    0,
  );
}

// উদাহরণ:
console.log(countVowels("Hello World")); // Output: 3
console.log(countVowels("JavaScript")); // Output: 3

// using reduce() and indexOf() method

const cVowels = (s) => {
  const vowels = "aeiouAEIOU";
  return [...s].reduce(
    (count, char) => (vowels.indexOf(char) !== -1 ? count + 1 : count),
    0,
  );
};

const s = "Hello World";
console.log(cVowels(s));

// using split()  reduce() includes()
function countVowels(str) {
  // Convert the string to lowercase to make the comparison case-insensitive
  str = str.toLowerCase();
  // Define vowels
  let vowels = "aeiou";

  // Use reduce to count vowels
  return str.split("").reduce((count, char) => {
    return vowels.includes(char) ? count + 1 : count;
  }, 0);
}

// Example usage
let testString = "Hello, World!";
console.log(countVowels(testString)); // Output would be 3

// Using map()
const cVowels = (s) => {
  const vowelsMap = new Map([
    ["a", true],
    ["e", true],
    ["i", true],
    ["o", true],
    ["u", true],
    ["A", true],
    ["E", true],
    ["I", true],
    ["O", true],
    ["U", true],
  ]);

  let count = 0;
  for (const char of s) {
    if (vowelsMap.has(char)) {
      count++;
    }
  }
  return count;
};

const s = "Hello World";
console.log(cVowels(s));

// Find Number of consonants in a string using JavaScript
// Count the number of consonant in a string // for of
const countConsonants = (str) => {
  str = str.toLowerCase();
  const consonantMatches = str.replace(/[^bcdfghjklmnpqrstvwxyz]/gi, "");
  //   return consonantMatches ? consonantMatches.length : 0;
  return consonantMatches.length;
};
console.log(countConsonants("man i am"));

const countConsonants = (str) => {
  str = str.toLowerCase();
  let count = 0;

  for (let char of str) {
    if (char >= "a" && char <= "z" && !"aeiou".includes(char)) {
      count++;
    }
  }
  return count;
};
console.log(countConsonants("man"));

//
const cVowels = (s) => {
  const matches = s.match(/[aeiou]/gi);
  return matches ? matches.length : 0;
};

const s = "Hello World";
console.log(cVowels(s));

//
const cVowels = (s) => {
  const vowels = "aeiouAEIOU";
  return [...s].reduce(
    (count, char) => (vowels.indexOf(char) !== -1 ? count + 1 : count),
    0,
  );
};

const s = "Hello World";
console.log(cVowels(s));

const cVowels = (s) => {
  const vowels = ["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"];
  return s.split("").filter((char) => vowels.includes(char)).length;
};

const s = "Hello World";
console.log(cVowels(s));

const cVowels = (s) => {
  const vowelsMap = new Map([
    ["a", true],
    ["e", true],
    ["i", true],
    ["o", true],
    ["u", true],
    ["A", true],
    ["E", true],
    ["I", true],
    ["O", true],
    ["U", true],
  ]);

  let count = 0;
  for (const char of s) {
    if (vowelsMap.has(char)) {
      count++;
    }
  }
  return count;
};

const s = "Hello World";
console.log(cVowels(s));

// How to Replace All Occurrences of a String in JavaScript?

// original string
// const str = "Hi man how are you? Hi Joher what are you doing";

// replace all occurrence of hi with hello
// const newStr = str.replace(/Hi/gi, "Hello");
// console.log(newStr);

// String split() and join()

// const newStr = str.split("Hi").join("Hello");
// console.log(newStr);

// using replaceAll()

// const newStr = str.replaceAll("Hi", "Hello");
// console.log(newStr);
// How to Replace All Occurrences of a String in JavaScript?
// using regular expression
const str = "Hi man how are you? Hi Joher what are you doing";
const findString = "Hi";
const replaceString = "Hello";
let regex = new RegExp(findString, "g");
let replacedString = str.replace(regex, replaceString);
console.log(replacedString);

const countChar = (str) => {
  let obj = {};
  for (const char of str) {
    obj[char] = (obj[char] || 0) + 1;
  }
  return obj;
};
console.log(countChar("hello mann "));

// Count the occurrences of a specific character in a string.

// count first way
const count = (s) => {
  const map = new Map(); // create a new empty object
  for (const char of s) {
    // loop every char of incoming parameter string
    map.set(char, (map.get(char) || 0) + 1);
  }
  return map;
};
const s = "hello world";
console.log(count(s));

// count second way
const count = (s) => {
  const obj = {};
  [...s].forEach((char) => {
    obj[char] = (obj[char] || 0) + 1;
  });
  return obj;
};

const s = "hello world";
console.log(count(s));

// count third way
const count = (s) => {
  return [...s].reduce((obj, char) => {
    obj[char] = (obj[char] || 0) + 1;
    return obj;
  }, {});
};

const s = "hello world";
console.log(count(s));

// count 4th way
const count = (s) => {
  return [...s].reduce((obj, char) => {
    obj[char] = (obj[char] || 0) + 1;
    return obj;
  }, {});
};

const s = "hello world";
console.log(count(s));

// count six way
const count = (s) => {
  const a = Array(256).fill(0);
  for (const char of s) {
    a[char.charCodeAt(0)]++;
  }
  return a;
};

const s = "hello";
console.log(count(s)["h".charCodeAt(0)]);

// count seven way
const count = (s) => {
  const obj = {};
  for (const char of new Set(s)) {
    obj[char] = (s.match(new RegExp(char, "g")) || []).length;
  }
  return obj;
};

const s = "hello world";

// Javascript program to Count the occurrences of a specific character in a string
const countFrequency = (str, targetChar) => {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] == targetChar) {
      count++;
    }
  }
  return count;
};

const str = "hello man";
const targetChar = "l";
console.log(countFrequency(str, targetChar));

const countFrequency = (str, targetChar) => {
  return [...str].reduce((count, char) => {
    return char === targetChar ? count + 1 : count;
  }, 0);
};
console.log(countFrequency("hello man holl anllo llo and llo", "l"));

const countFrequency = (str, targetChar) => {
  const regexPattern = new RegExp(targetChar, "g");
  const matchFrequency = str.match(regexPattern);
  const counter = matchFrequency ? matchFrequency.length : 0;
  return counter;
};
console.log(countFrequency("hell world", "l"));

const countFrequency = (str, targetChar) => {
  const strArr = str.split("");
  const count = strArr.filter((char) => char === targetChar).length;
  return count;
};
console.log(countFrequency("hello world", "l"));

// Javascript program to print all duplicate characters in a string
// p, count = 1,r, count = 2,o, count = 1,g, count = 2,a, count = 1,m, count = 2,i, count = 1,n, count = 1
// programming
const printDuplicate = (str) => {
  let obj = {};
  for (let char of str) {
    obj[char] = (obj[char] || 0) + 1;
  }
  for (let key in obj) {
    if (obj[key] > 1) {
      console.log(key + ", count = " + obj[key]);
    }
  }
};
printDuplicate("programming");

// javascript program to count the occurrences of a specific character in a string
const countCharacterOccurrences = (str, targetChar) => {
  let count = 0;
  for (let char of str) {
    if (char === targetChar) {
      count++;
    }
  }

  console.log(`${targetChar}  appears in ${count} times in the string.`);
};
countCharacterOccurrences("JavaScript is Awesome");
/////////////////////////////////////////
// console.log() closes the output stream automatically, the "line break" is because it is the next output session. You will see its true form if you use document.write.

// var triangle = function (row, col) {
//     if(row == 0){
//         return
//     }
//     if(col < row){
//         document.write("*")
//         triangle(row, col + 1)
//     }else{
//         document.write("<br/>")
//         triangle(row - 1, 0)
//     }
// }
// triangle(4, 0)
// Full page
// But if you insist to use console.log(), some modification must be made:

// var triangle = function (row, col, stream = "") {
//  if (row == 0) {
//    return;
//  }
//  if (col < row) {
//    stream += "*";
//    triangle(row, col + 1, stream);
//  } else {
//    console.log(stream);
//    stream = "";
//    triangle(row - 1, 0, stream);
//  }
// };
// triangle(4, 0);
