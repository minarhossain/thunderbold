/*
// recursive রিকার্সিভ ফাংশন (Recursive Function) কী?
// রিকার্সিভ ফাংশন হলো এমন একটি ফাংশন যা নিজেই নিজেকে কল করে নির্দিষ্ট একটি কাজ শেষ করতে ।

// basic syntax 
function recursiveFunction(){

.... body
recursiveFunction()
}
✅ রিকার্সনের দুটি গুরুত্বপূর্ণ অংশ:
Base Case (বেস কেস) – কখন রিকার্সন থেমে যাবে সেটা নির্ধারণ করে।

Recursive Case (রিকার্সিভ কেস) – যেখানে ফাংশন নিজেকে আবার কল করে।


🧠 কেন রিকার্সিভ ফাংশন ব্যবহার করা হয়?
জটিল প্রবলেমকে ছোট ছোট সাব-প্রবলেমে ভেঙে সমাধান করার জন্য।

অনেক ক্ষেত্রে ইটারেটিভ সমাধান (লুপ দিয়ে) খুব জটিল হয়ে গেলে রিকার্সন সহজ এবং ক্লিন কোড দেয়।

গঠনগত ডেটা যেমন: গাছ (Tree), গ্রাফ (Graph), নেস্টেড স্ট্রাকচার ইত্যাদি ট্রাভার্স করার সময়।

*/

const factorial = (n) => {
  if (n === 0) return 1; // base case
  return n * factorial(n - 1); // recursive case
};

console.log(factorial(5)); // 5 * 4 * 3 * 2 * 1 = 120

/*
ব্যাখ্যা:
factorial(5) → 5 * factorial(4)
factorial(4) → 4 * factorial(3)
factorial(3) → 3 * factorial(2)
factorial(2) → 2 * factorial(1)
factorial(1) → 1 * factorial(0)
factorial(0) → 1 (base case)

এরপর উপরে উঠতে উঠতে ফলাফল তৈরি হয়।



factorial(0) → 1 (base case)

এরপর উপরে উঠতে উঠতে ফলাফল তৈরি হয়।

*/

function fibonacci(n) {
  if (n === 0) return 0; // base case
  if (n === 1) return 1;
  // if (n <= 1) return n; // base case
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(5)); // 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, 1597, 2584, 4181, 6765

/*

Intermediate Example: Fibonacci Series
function fibonacci(n) {
  if (n === 0) return 0;
  if (n === 1) return 1;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(6)); // Output: 8
ব্যাখ্যা:
Fibonacci সিরিজ: 0, 1, 1, 2, 3, 5, 8...

প্রতিটি সংখ্যা আগের দুই সংখ্যার যোগফল।


🧩 Advanced Example: Tree Traversal (DFS)
const tree = {
  value: 1,
  children: [
    {
      value: 2,
      children: [
        { value: 4, children: [] },
        { value: 5, children: [] }
      ]
    },
    {
      value: 3,
      children: []
    }
  ]
};

function traverse(node) {
  console.log(node.value);
  for (const child of node.children) {
    traverse(child); // Recursive call
  }
}

traverse(tree);

ব্যাখ্যা:
একটি নেস্টেড অবজেক্ট ট্রি তৈরি করা হয়েছে।

traverse() ফাংশন রিকার্সিভভাবে প্রতিটি নোডে গিয়ে তার ভ্যালু প্রিন্ট করছে।

🧠 কখন রিকার্সন ব্যবহার করা উচিত?
সমস্যা ধরণ  রিকার্সন ব্যবহারের উপযুক্ততা
Factorial, Fibonacci  ✅ খুব ভালো
গাছ/গ্রাফ ট্রাভার্সাল ✅ অপরিহার্য
নেস্টেড JSON ট্রাভার্স  ✅ খুব দরকারি
সাধারণ লুপ (যেমন যোগফল, গুণফল)  ❌ না করলেই ভালো (ইটারেশন ভালো)
পারফরম্যান্স সেনসিটিভ ⚠️ Stack overflow হতে পারে
⚠️ রিকার্সিভ ফাংশনে সাবধানতা:
সঠিক base case না দিলে infinite recursion হয়ে যাবে এবং stack overflow হবে।

অনেক বেশি ডিপ লেভেল হলে পারফরম্যান্স খারাপ হতে পারে।

🛠️ Tail Recursion (একটু অ্যাডভান্সড)
function factorial(n, acc = 1) {
  if (n === 0) return acc;
  return factorial(n - 1, n * acc); // accumulator
}
console.log(factorial(5)); // 120
ব্যাখ্যা:
এখানে রিটার্ন স্টেটমেন্টে সরাসরি রিকার্সিভ কল হচ্ছে।

যদি JavaScript ইঞ্জিন Tail Call Optimization সাপোর্ট করে, তাহলে এটা মেমরি efficient হয়।

✍️ উপসংহার:
রিকার্সন শেখা মানে হচ্ছে — জটিল সমস্যাকে সহজভাবে ভাবা শেখা।
তুমি যখন দেখো একটি সমস্যা নিজের ছোট সংস্করণ দিয়ে সমাধান করা যায় — তখনই রিকার্সনের সময়।

🔰 Basic Level Problems
1. Factorial of a Number
👉 factorial(5) → 5 * 4 * 3 * 2 * 1 = 120

Hint: Base case → n === 0, Recursive case → n * factorial(n - 1)

2. Sum of First N Natural Numbers
👉 sum(4) → 4 + 3 + 2 + 1 = 10

Hint: Base case → n === 0, Recursive case → n + sum(n - 1)

3. Print Numbers from 1 to N
👉 printNumbers(5) → 1 2 3 4 5

Hint: Recursive call আগে না পরে দিলে বিপরীত দিকেও প্রিন্ট করা যায়।

4. Reverse a String
👉 reverse("minar") → "ranim"

Hint: ছোট অংশ নিয়ে কাজ করে বাকি অংশের সাথে যোগ করো।

🧠 Intermediate Level Problems
5. Fibonacci Number
👉 fibonacci(6) → 8

Hint: Base case → n === 0 or n === 1, Recursive case → fibonacci(n - 1) + fibonacci(n - 2)

6. Find Power (x^n)
👉 power(2, 3) → 8

Hint: Recursive case → x * power(x, n - 1)

7. Check Palindrome (Recursively)
👉 isPalindrome("madam") → true

Hint: প্রথম ও শেষ অক্ষর মিলে কিনা চেক করো, এরপর মাঝের অংশ নিয়ে আবার চেক করো।

8. Sum of Digits
👉 sumOfDigits(1234) → 1 + 2 + 3 + 4 = 10

Hint: শেষ অংক বের করে যোগ করো, বাকি সংখ্যার জন্য রিকার্সিভ কল।

🧩 Advanced Level Problems
9. Print All Subsets of a String
👉 subsets("ab") → ["", "a", "b", "ab"]

Hint: প্রতিবার এক অক্ষর রাখবা না রাখবা – এই দুই রাস্তায় এগোও।

10. Nested Array Sum
const arr = [1, [2, [3, 4]], 5];
// sum = 15
Hint: এক্সপ্লোর করো প্রতিটি আইটেম, যদি অ্যারে হয় তাহলে আবার কল করো।

11. Flatten Nested Array
👉 [1, [2, [3, 4]], 5] → [1, 2, 3, 4, 5]

Hint: Array.isArray() দিয়ে চেক করো ভিতরে আরেকটা অ্যারে আছে কিনা।

12. Binary Search Using Recursion
👉 binarySearch([1,2,3,4,5,6,7], 4) → index 3

Hint: mid বের করে, target বড় নাকি ছোট সেটা দেখে বাকি অংশে খুঁজো।

✍️ চাইলে আমি একে একে প্রতিটা প্রবলেমের সলিউশন ব্যাখ্যাসহ করে দিতে পারি।
তুমি বলো – কোন লেভেল থেকে শুরু করতে চাও? Basic থেকে একে একে নাকি সরাসরি Intermediate/Advanced?
আর তুমি কি চাও নিজে করার পর আমার কাছে যাচাই করাতে? 😄


You said:
from basic
ChatGPT said:
দারুণ! তাহলে চল আমরা Basic Recursive Problem Set থেকে একে একে শুরু করি — ব্যাখ্যা, কোড, এবং ভিজ্যুয়াল বোঝানোর চেষ্টা করব যেন তুমি ভালোভাবে ধরতে পারো।

✅ Problem 1: Factorial of a Number
📄 Description:
একটি পজিটিভ সংখ্যা n এর Factorial বের করো।

Factorial এর ফর্মুলা:

n! = n × (n-1) × (n-2) × ... × 1
Example:
factorial(5) = 5 × 4 × 3 × 2 × 1 = 120

📌 Recursive Thinking:
Base Case:
যখন n === 0, তখন factorial(0) = 1
(কারণ ০ এর factorial ১ হয়)

Recursive Case:
factorial(n) = n * factorial(n - 1)

✅ Code:
function factorial(n) {
  if (n === 0) {
    return 1; // base case
  }
  return n * factorial(n - 1); // recursive case
}

console.log(factorial(5)); // Output: 120
🔁 Execution Flow (factorial(3)):
factorial(3)
= 3 * factorial(2)
= 3 * (2 * factorial(1))
= 3 * (2 * (1 * factorial(0)))
= 3 * 2 * 1 * 1
= 6
⚠️ Note:
যদি n negative হয় তাহলে Error দেওয়া উচিত:

if (n < 0) {
  throw new Error("Negative number not allowed");
}
তুমি চাও কি আমি তোমাকে এখনি একটা ছোট practice task দেই এই টপিকের ওপর? নাকি আমরা সরাসরি পরের প্রোবলেমে যাই (Sum of natural numbers)? 😄

You said:
 আমরা সরাসরি পরের প্রোবলেমে যাই (Sum of natural numbers)? 😄
ChatGPT said:
চল দারুন! 😊
এবার আমরা নিচের প্রোবলেমটা করব:

✅ Problem 2: Sum of First N Natural Numbers
📄 Description:
তুমি একটা ফাংশন বানাবে যেটা 1 থেকে n পর্যন্ত সব সংখ্যার যোগফল বের করবে।

Example:
sum(5) = 1 + 2 + 3 + 4 + 5 = 15

📌 Recursive Thinking:
Base Case:
যখন n === 0, তখন যোগফল 0

Recursive Case:
sum(n) = n + sum(n - 1)

✅ Code:
function sum(n) {
  if (n === 0) {
    return 0; // base case
  }
  return n + sum(n - 1); // recursive case
}

console.log(sum(5)); // Output: 15
🔁 Execution Flow (sum(3)):
sum(3)
= 3 + sum(2)
= 3 + (2 + sum(1))
= 3 + (2 + (1 + sum(0)))
= 3 + 2 + 1 + 0
= 6
⚠️ Note:
যদি কেউ sum(-1) ডাকে, তখন একটা Error দিয়ে দেওয়া যায়:

if (n < 0) {
  throw new Error("Negative number not allowed");
}
তুমি যদি চাও, আমি তোমাকে এই problem-এর একটা tail recursion version দেখাতে পারি, কিংবা আমরা সরাসরি পরের problem — Print Numbers from 1 to N এ যেতেও পারি। কোনটা করবে? 😄

You said:
yes  i want and after that go to the next problem
ChatGPT said:
চমৎকার! তাহলে আগে দেখে নিই এই problem-এর Tail Recursion version, তারপর চলে যাব পরের problem-এ।

🔁 Tail Recursive Sum Function
📌 Concept:
Tail recursion মানে হলো — রিকার্সিভ কলটা function-এর একদম শেষে হয়। এটা করলে (যদি JavaScript ইঞ্জিন সাপোর্ট করে) মেমোরি ব্যবহার কম হয়।

✅ Code (Tail Recursive Version):
function sum(n, acc = 0) {
  if (n === 0) {
    return acc;
  }
  return sum(n - 1, acc + n); // tail-recursive call
}

console.log(sum(5)); // Output: 15
⚙️ ব্যাখ্যা:
acc হচ্ছে accumulator, মানে আগের যোগফল জমিয়ে রাখে।

প্রত্যেক স্টেপে n কমিয়ে acc-এর সাথে যোগ করি।

🚀 চল এবার যাই → Problem 3: Print Numbers from 1 to N
📄 Description:
তুমি একটা ফাংশন বানাবে, যেটা 1 থেকে n পর্যন্ত সংখ্যা প্রিন্ট করবে।

Example:

printNumbers(5)
// Output: 1 2 3 4 5
📌 Recursive Thinking:
✅ Base Case:
যখন n === 0, তখন কিছুই করব না (বা থেমে যাব)

✅ Recursive Case:
প্রথমে printNumbers(n - 1) কল করব
তারপর console.log(n) করব

✅ Code:
function printNumbers(n) {
  if (n === 0) return; // base case
  printNumbers(n - 1); // recursive call first
  console.log(n);      // then print current number
}

printNumbers(5); // Output: 1 2 3 4 5
🔄 Execution Order:
printNumbers(5)
→ printNumbers(4)
→ printNumbers(3)
→ printNumbers(2)
→ printNumbers(1)
→ printNumbers(0) → stop
← console.log(1)
← console.log(2)
← console.log(3)
← console.log(4)
← console.log(5)
🔁 অন্যভাবে করলে উল্টো দিকেও প্রিন্ট করতে পারো:
function printReverse(n) {
  if (n === 0) return;
  console.log(n);
  printReverse(n - 1);
}
তাহলে এবার আমরা কি পরের প্রোবলেমে (Problem 4: Reverse a String using recursion) যাব? নাকি তুমি এটায় একটু প্র‍্যাকটিস করতে চাও আগে? 😄


function factorial(n) {
  if (n === 0) return 1;
  return n * factorial(n - 1);
}

console.log(factorial(3));

// fibonacci sequence

function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}
console.log(fibonacci(10));

// sum of array
function sumArray(arr) {
  if (arr.length === 0) return 0;
  return arr[0] + sumArray(arr.slice(1));
}

// power function (x^n)
function power(x, n) {
  if (n === 0) return 1;
  return x * power(x, n - 1);
}

// string reverse
function reverseString(str) {
  if (str === "") return "";
  return reverseString(str.substr(1)) + str[0];
}

// Intermediate level
// Palindrome check
function isPalindrome(str) {
  if (str.length <= 1) return true;
  if (str[0] !== str[str.length - 1]) return false;
  return isPalindrome(str.slice(1, -1));
}

// Array flattern check
function flatten(arr) {
  return arr.reduce(
    (acc, val) => acc.concat(Array.isArray(val) ? flatten(val) : val),
    [],
  );
}

// গসাগু (GCD) নির্ণয়
function gcd(a, b) {
  if (b === 0) return a;
  return gcd(b, a % b);
}

// binary search
function binarySearch(arr, target, low = 0, high = arr.length - 1) {
  if (low > high) return -1;
  const mid = Math.floor((low + high) / 2);
  if (arr[mid] === target) return mid;
  return arr[mid] > target
    ? binarySearch(arr, target, low, mid - 1)
    : binarySearch(arr, target, mid + 1, high);
}

// Countdown print
function countdown(n) {
  if (n < 0) return "Done!";
  console.log(n);
  return countdown(n - 1);
}

// Advanced Level
// tree node count
class Node {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

function countNodes(root) {
  if (!root) return 0;
  return 1 + countNodes(root.left) + countNodes(root.right);
}

// Depth first charge(DFS)

function dfs(node, target) {
  if (!node) return false;
  if (node.value === target) return true;
  return dfs(node.left, target) || dfs(node.right, target);
}

// Tower of hanoi
function towerOfHanoi(n, source, auxiliary, target) {
  if (n === 1) {
    console.log(`Move disk 1 from ${source} to ${target}`);
    return;
  }
  towerOfHanoi(n - 1, source, target, auxiliary);
  console.log(`Move disk ${n} from ${source} to ${target}`);
  towerOfHanoi(n - 1, auxiliary, source, target);
}

// Permutation generator
function permutations(arr) {
  if (arr.length === 1) return [arr];
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    const rest = [...arr.slice(0, i), ...arr.slice(i + 1)];
    const perms = permutations(rest).map((p) => [arr[i], ...p]);
    result.push(...perms);
  }
  return result;
}

// Combination Generator
function combinations(arr, k) {
  if (k === 0) return [[]];
  if (arr.length === 0) return [];
  const [first, ...rest] = arr;
  return [
    ...combinations(rest, k - 1).map((c) => [first, ...c]),
    ...combinations(rest, k),
  ];
}

// Fast exponention
function fastExpo(x, n) {
  if (n === 0) return 1;
  if (n % 2 === 0) return fastExpo(x * x, n / 2);
  return x * fastExpo(x * x, (n - 1) / 2);
}

// Decimal to binary
function decimalToBinary(n) {
  if (n === 0) return "0";
  if (n === 1) return "1";
  return decimalToBinary(Math.floor(n / 2)) + (n % 2).toString();
}

// LinkedList reverse
class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

function reverseList(head) {
  if (!head || !head.next) return head;
  const reversed = reverseList(head.next);
  head.next.next = head;
  head.next = null;
  return reversed;
}

// Valid binary search tree
function isValidBST(root, min = -Infinity, max = Infinity) {
  if (!root) return true;
  if (root.val <= min || root.val >= max) return false;
  return (
    isValidBST(root.left, min, root.val) &&
    isValidBST(root.right, root.val, max)
  );
}

// Backtracking Maj pathfinding
function findMazePaths(maze, x = 0, y = 0, path = "") {
  if (
    x < 0 ||
    y < 0 ||
    x >= maze.length ||
    y >= maze[0].length ||
    maze[x][y] === 1
  )
    return [];
  if (x === maze.length - 1 && y === maze[0].length - 1) return [path];
  maze[x][y] = 1; // Mark visited
  const paths = [
    ...findMazePaths(maze, x + 1, y, path + "D"),
    ...findMazePaths(maze, x, y + 1, path + "R"),
    ...findMazePaths(maze, x - 1, y, path + "U"),
    ...findMazePaths(maze, x, y - 1, path + "L"),
  ];
  maze[x][y] = 0; // Unmark for backtracking
  return paths;
}


*/

// sum of two numbers
const sumOfTwoNumbers = (a, b) => {
  return a + b;
};
console.log(sumOfTwoNumbers(5, 6)); // 11

const sumOfThreeNums = (a, b, c) => {
  const result = a + b + c;
  return result;
};
console.log(sumOfThreeNums(2, 3, 4)); //9
