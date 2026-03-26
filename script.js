// // var a = 10;
// // let a = 10;
// // JavaScript can "display" data in different ways:

// // Writing into an HTML element, using innerHTML or

// // console.log(a);                    // Writing into the browser console, using console.log().
// // document.write(a); innerText.      // Writing into the HTML output using document.write().
// // window.alert(a);                   // Writing into an alert box, using window.alert().
// // alert(a);                          // Writing into an alert box, using alert().

// // document.getElementById("demo").innerHTML = "<h2>Hello World</h2>";  //Writing into an HTML element, using innerHTML or innerText.

// /* Guess_number Game

// let number = prompt("Enter the number: ");
// let guess_number = 99;
// let score = 0;
// while(number!=guess_number)
// {
//     document.write("You enter the number: "+number + "<br>");
//     score++
//     number = prompt("Enter the number: ");
// }
// document.write("You Scored: "+score);

// */

// // 1. Store your name, age, and city in variables and print them.

// /* let name = "Indresh";
// let age = 23;
// let city = "Kadapa";
// document.write(name + "<br>");
// document.write(age + "<br>");
// document.write(city);
// */

// // 2. Swap two numbers using a third variable.

// /* let a = 10;
// let b = 20;
// let temp = a;
// a=b;
// b=temp;
// document.write(a);
// document.write(b); */

// // without variable.

// /* let a = 50;
// let b = 20;
// a = a + b;  //10 + 20 = 30
// b = a - b;  //30 - 20 = 10
// a = a - b;  //30 - 10 = 20
// document.write(a);
// document.write(b); */

// // 3. Write a program to check if a number is even or odd.

// /* let a = 1
// if(a%2 === 0)
// {
//     document.write("It is a Even Number");
// }
// else
// {
//     document.write("It is Odd Number");
// } */

// // 4. Write one program:

// // Take a number

// // Print "Positive", "Negative", or "Zero"

// /*
// let a = 0;
// if(a===0)
// {
//     document.write("Zero");
// }
// else if(a>0)
// {
//     document.write("Positive");
// }
// else
// {
//     document.write("Negative");
// }
// */

// // 4. Find the largest of 3 numbers.

// /* let a = 10;
// let b = 20;
// let c = 30;
// let max;
// if(a>b && a>c)
// {
//     max = a;
//     document.write(max);
// }
// else if(b>a && b>c)
// {
//     max = b;
//     document.write(max);
// }
// else
// {
//     document.write(c);
// } */

// // 5. Calculate simple interest.

// /* let p = 10000;
// let r = 2;
// let t = 3;
// let si = (p * r * t)/100;
// document.write(si); */

// // 6. Check if a person is eligible to vote.

// /* let age = Number(prompt("Enter the age"));
// if(age >= 18)
// {
//     document.write("Person is eligible to vote");
// }
// else
// {
//     document.write("Person is not eligible to vote");
// } */

// // 7. Grade system:

// //    90+ → A

// //    70–89 → B

// //    50–69 → C

// //    Else → Fail

// /* let a = 75;

// if(a >= 90) {
//     document.write("A");
// }
// else if(a >= 70) {
//     document.write("B");
// }
// else if(a >= 50) {
//     document.write("C");
// }
// else {
//     document.write("Fail");
// }
//  */

// // const cars = ["BMW", "Volvo", "Saab", "Ford", "Fiat", "Audi"];

// // let text = "";
// // for (let i = 0; i < cars.length; i++) {
// //   text += cars[i] + "<br>";
// // }

// // document.getElementById("demo").innerHTML = text;

// // 8. Print numbers from 1 to 100.

// /* let n = 100;
// for(let i=1; i<=n; i++)
// {
//     document.write(i + "<br>");
// } */

// // 9. Print multiplication table of 5.

// /* let n = 10;
// let m = 5;
// let ans;
// for(let i=1; i<=n; i++)
// {
//     ans = m * i;
//     document.write(m+"*"+i+"="+ans+"<br>");
// } */

// // 10. Find sum of first 10 numbers.

// /* let n = 2;
// let sum = 0;
// for(let i = 1; i<=n; i++)
// {
//     sum += i;
// }
// document.write(sum); */

// // 11. Reverse a number (e.g., 123 → 321).

// /*
// let on = 123;
// let ren = 0;
// while(on!=0)
// {
//     ren = ren * 10 + on % 10;
//     on = Math.floor(on / 10);
// }
// document.write(ren);
// */

// // 12. Find largest element in array.

// /*
// let arr = [100,20,30,40,10];
// let large = arr[0];

// for(let i of arr)
// {
//     if(i > large)
//     {
//         large = i;
//     }
// }
// document.write(large);
// */

// // 13. Remove duplicate values.

// /*
// let arr = [10,20,30,40,50,40];
// let arr1 = [];

// for(let i of arr)
// {
//     if(!arr1.includes(i))
//     {
//         arr1.push(i);
//     }
// }
// document.write(arr1);
// */

// // 14. Sort an array manually (without sort()).

// /*
// let arr = [10,50,30,40,20];

// for(let i=0; i<arr.length; i++)
// {
//     for(let j=i+1; j<arr.length; j++)
//     {
//         if(arr[i] > arr[j])
//         {
//             let temp = arr[i];
//             arr[i] = arr[j];
//             arr[j] = temp;
//         }
//     }
// }
// document.write(arr);
// */

// // 15. Count even and odd numbers.

// /*
// let arr = [10,20,30,41,50];
// let even = 0;
// let odd = 0;

// for(let i of arr)
// {
//     if(i % 2 === 0)
//         even++;
//     else
//         odd++;
// }

// document.write("Even: " + even + "<br>");
// document.write("Odd: " + odd);
// */

// // let bag = ['book','pen','pencil','eraser'];
// //         /*without Loops*/
// // // document.write(bag[0]+"<br>");
// // // document.write(bag[1]+"<br>");
// // // document.write(bag[2]+"<br>");
// // // document.write(bag[3]+"<br>");
// //         /*with Loops/*
// // for(let i = 0; i<bag.length;i++)
// // {
// //     document.write(bag[i]+"<br>");
// // }

// // 1. Find Largest Number

// // let num = [10,40,50,70];
// // let large = num[0];
// // for(let i=0; i<num.length;i++)
// // {
// //     if(num[i]>large)
// //     {
// //         large = num[i];
// //     }
// // }
// // document.write(large);

// // 2. Find Sum of Array

// // let num = [10,20,30,70];
// // let sum = 0;
// // for(let i=0; i<num.length;i++)
// // {
// //     sum = sum + num[i];
// // }
// // document.write(sum);

// // 3. Count Even Numbers

// // let num = [10,15,20,25,30];
// // let count = 0;
// // for(let i=0; i<num.length;i++)
// // {
// //     if(num[i]%2 === 0)
// //     {
// //         count++;
// //     }
// // }
// // document.write(count);

// // 4. Reverse an Array

// // let arr = [10,20,30,40];
// // let rev =[];
// // for(let i=arr.length-1;i>=0;i--)
// // {
// //     rev.push(arr[i]);
// // }
// // document.write(rev);

// // 5. Remove Duplicates (Very Important)

// // let arr = [10,20,30,10,20];
// // let uni = [];
// // for(let i=0; i<arr.length; i++)
// // {
// //     if(!uni.includes(arr[i])) // searching the element is it.
// //         {
// //             uni.push(arr[i]);
// //         }

// // }
// // document.write(uni);

// // map() → transform each item

// // let num = [1,2,3];
// // let squares = num.map(n => n*n); // change the every element.
// // document.write(squares);

// // filter() → keep some items

// // let nums = [10,15,20,25];
// // let evens = nums.filter(n=>n%2===0); // selecting the only matching ones.
// // document.write(evens);

// // reduce() → make single value

// // let nums = [10,20,30,40];
// // let sum = nums.reduce((total,n)=> total+n,0); // combine everything into one.
// // document.write(sum);

// // Find smallest number in array

// // let num = [10,20,40,50,5];
// // let small = num[0];
// // for(let i=0;i<num.length;i++)
// // {
// //     if(num[i]<small)
// //     {
// //         small = num[i];
// //     }
// // }
// // document.write(small);

// // Count how many numbers > 50

// // let num = [10,20,50,30,40,50,60,70,50,50];
// // let count = 0;
// // for(let i=0; i<num.length;i++)
// // {
// //     if(num[i]===50)
// //     {
// //         count++;
// //     }
// // }
// // document.write(count);

// // let count = num.filter(n=> n===50).length;
// // document.write(count);

// // Multiply all elements by 2

// // let num = [1,2,3,4,5,6,7,8,9,10];
// // let mul = num.map(n=>n*2);
// // document.write(mul);

// // Check if array contains 25

// // let arr = [10,25,40,25,30,25];
// // let num = arr.filter(n=> n===25);
// // let count = num.length;
// // document.write(num+"<br>");
// // document.write(count)

// // let name = "Indresh";
// // document.write(name[0]);
// // document.write(name[3]);

// // Pattern 1: Reverse a String (MOST IMPORTANT)
// // Problem:

// // "hello" → "olleh"
// // let str = "hello";
// // let rev = "";
// // for(let i=str.length-1;i>=0;i--)
// // {
// //     rev = rev + str[i];
// // }
// // document.write(rev);

// // Pattern 2: Count Vowels

// // Vowels: a e i o u

// // let str = "indresh";
// // let count = 0;
// // for (let i = 0; i < str.length; i++) {
// //   let ch = str[i];
// //   if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
// //     count++;
// //   }
// // }
// // document.write(count);

// // let str = "mom";
// // let rev = "";
// // for(let i=str.length-1;i>=0;i--)
// // {
// //     rev = rev + str[i];
// // }
// // if(rev===str)
// // {
// //     document.write("Palindrome");
// // }
// // else
// // {
// //     document.write("Not a Palindrome");
// // }

// // let str = "bob";
// // let result = {};

// // for (let i = 0; i < str.length; i++) {
// //     let ch = str[i];

// //     if (result[ch]) {
// //         result[ch]++;
// //     } else {
// //         result[ch] = 1;
// //     }
// // }

// // console.log(result);

// // let txt = "I am learning javascript programming";
// // let word = txt.split(" ");
// // let long = "";
// // for(let i=0; i<word.length;i++)
// // {
// //     if(word[i].length > long.length)
// //     {
// //         long = word[i];
// //     }
// // }
// // document.write(long);

// // let str = "indresh";
// // let count = 0;
// // for(let i=0; i<str.length;i++)
// // {
// //     let ch = str[i];
// //     if(ch != 'a'&& ch != 'e'&& ch !='i'&& ch != 'o'&& ch != 'u')
// //     {
// //         count++;
// //     }
// // }
// // document.write(count);

// // let str = "I am learning js"
// // let test = str.includes("js");
// // document.write(test)

// // let str = 'hello';
// // let str1 = str.charAt(0).toUpperCase() + str.slice(1);
// // document.write(str1);

// // let str = "hello world";
// // let str1 = str.split(" ").join("");
// // document.write(str1);

// // let nums = [1, 2, 3, 4];

// // let doubled = nums.map(n => n * 2);

// // console.log(doubled);
// // // [2, 4, 6, 8]

// // let nums = [1, 2, 3, 4, 5, 6];

// // let even = nums.filter(n => n % 2 === 0);

// // console.log(even);
// // // [2, 4, 6]

// // let nums = [1, 2, 3, 4];

// // let sum = nums.reduce((total, n) => total + n, 0);

// // console.log(sum);
// // // 10

// // let nums = [5, 8, 12, 20];

// // let result = nums.find(n => n > 10);

// // console.log(result);
// // // 12

// // let nums = [1, 3, 5, 8];

// // let hasEven = nums.some(n => n % 2 === 0);

// // console.log(hasEven);
// // // true

// // let nums = [2, 4, 6, 8];

// // let allEven = nums.every(n => n % 2 === 0);

// // console.log(allEven);
// // // true

// // let fruits = ["apple", "banana", "mango"];

// // console.log(fruits.includes("banana"));
// // // true

// // let nums = [5, 1, 10, 2];

// // nums.sort((a, b) => b - a);

// // console.log(nums);
// // // [1, 2, 5, 10]

// // | Method   | Use For               |
// // | -------- | --------------------- |
// // | map      | Modify each item      |
// // | filter   | Remove unwanted items |
// // | reduce   | Make one value        |
// // | find     | First matching item   |
// // | some     | At least one?         |
// // | every    | All items?            |
// // | includes | Exists or not         |
// // | sort     | Arrange order         |

// // | Concept        | Purpose               |
// // | -------------- | --------------------- |
// // | Destructuring  | Take values easily    |
// // | Spread (`...`) | Copy / Merge / Expand |
// // | flat()         | Remove nested arrays  |

// // let arr = [10, 20];
// // let [a, b] = arr;

// // console.log(a); // 10
// // console.log(b); // 20

// // let user = {
// //   name: "Indresh",
// //   age: 25,
// //   place:"Chennai"

// // };

// // console.log(user.name , user.age);

// // let { name, age } = user;

// // console.log(name); // Indresh
// // console.log(age);  // 25

// // let arr1 = [1, 2, 3];
// // let arr2 = [...arr1];

// // console.log(arr2); // [1,2,3]

// // let a = [1, 2];
// // let b = [3, 4];

// // let combined = [...a, ...b];

// // console.log(combined); // [1,2,3,4]

// // let user = { name: "Indresh" };

// // let updatedUser = { ...user, age: 25 };

// // console.log(updatedUser);
// // // { name: "Indresh", age: 25 }

// // let arr = [1, [2, 3], [4, 5]];

// // console.log(arr);
// // // [1, [2,3], [4,5]]

// // let arr = [1, [2, 3], [4, 5]];

// // let flatArr = arr.flat();

// // console.log(flatArr);
// // // [1,2,3,4,5]

// // let arr = [1, [2, [3, 4]]];

// // console.log(arr.flat(2));
// // // [1,2,3,4]

// function add(a,b)
// {
//     return a + b;
// }
// // document.write(add(5,5)+"<br>");

// function square(n)
// {
//     return n*n;
// }
// let ans = square(5);
// // document.write(ans + "<br>");

// function greet() {
//   console.log("Hello");
// }
// greet();//✅ Hoisted (can call before definition)

// let gret = function () {
//    console.log("Hello");
// };
// // document.write(gret);
// gret();//❌ Not hoisted

// let greed = () => {
//   console.log("Hello");
// };
// greed();
// //Used heavily in:
// // React
// // map/filter
// // callbacks

// // Functions with Default Values
// function gred(name="guest")
// {
//     console.log("hello" + name);
// }
// gred();
// gred("Indresh");

// // Functions Returning Objects (Real World)

// function createUser(name, age) {
//   return {
//     name: name,
//     age: age
//   };
// }

// let user = createUser("Indresh", 22);
// console.log(user);
// // Used in:
// // APIs
// // React
// // Backend

// function processUser(name, callback) {
//   console.log("Processing " + name);
//   callback();
// }

// processUser("Indresh", function () {
//   console.log("Done!");
// });

// // In React:
// // onClick={() => handleSubmit()}

// // In APIs:
// // fetch(url).then(response => response.json())

// // In array methods:
// // arr.map(n => n * 2);

// // In form validation:
// // function validateEmail(email) { }

// // Function to check even/odd

// function checkEvenOrOdd(n)
// {
//     if(n%2===0)
//     {
//         return "Even";
//     }
//     else
//     {
//         return "Odd";
//     }
// };
// // document.write(checkEvenOrOdd(5)+"<br>");

// // Function to find largest of 3 numbers

// function large(a,b,c)
// {
//     if(a>=b && a>=c)
//     {
//         return a;
//     }
//     else if(b>=a && b>=c)
//     {
//         return b;
//     }
//     else
//     {
//         return c;
//     }
// };
// // document.write(large(5,6,7)+"<br>");

// // Function to reverse a string

// function revString(str)
// {
//     let rev = "";
//     for(let i=str.length-1; i>=0; i--)
//     {
//         rev = rev + str[i];
//     }
//     return rev;
// }
// // document.write(revString('hello')+"<br>");

// // Function to count vowels

// function countVowels(str)
// {
//     let count = 0;
//     for(let i=0; i<str.length; i++)
//     {
//         let ch = str[i];
//         if(ch==='a' || ch==='e' || ch==='i' || ch==='o' || ch==='u')
//         {
//             count++;
//         }
//     }
//     return count;
// }
// // document.write(countVowels("indresh"));

// // Function to check palindrome

// function isPalindrome(str) {
//     let reversed = "";

//     for (let i = str.length - 1; i >= 0; i--) {
//         reversed += str[i];
//     }

//     if (str === reversed)
//         return true;
//     else
//         return false;
// }

// console.log(isPalindrome("madam"));
// console.log(isPalindrome("hello"));

// // Second Largest Number in Array

// function secondLargest(arr) {
//     let largest = -Infinity;
//     let second = -Infinity;

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > largest) {
//             second = largest;
//             largest = arr[i];
//         }
//         else if (arr[i] > second && arr[i] !== largest) {
//             second = arr[i];
//         }
//     }

//     return second;
// }

// console.log(secondLargest([10, 5, 8, 20, 15]));

// // Count Words in Sentence

// function countWords(sentence) {
//     let words = sentence.trim().split(" ");
//     return words.length;
// }

// console.log(countWords("I love javascript"));

// // Global Scope

// let name = "Indresh"; // global

// function show() {
//   console.log(name);
// }

// show();

// // Function Scope

// function test() {
//   let age = 22;
//   console.log(age);
// }

// test();
// // console.log(age); // ❌ Error

// // Block Scope (let & const only)

// if (true) {
//   let x = 10;
//   console.log(x)
// }

// // console.log(x); // ❌ Error

// // var ignores block scope ❗

// if (true) {
//   var y = 20;
// }

// console.log(y); // ✅ works

// // Without default:

// function greet(name) {
//   console.log("Hello " + name);
// }

// greet(); // Hello undefined ❌

// // With Default Parameter

// function greet(name = "Guest") {
//   console.log("Hello " + name);
// }

// greet();        // Hello Guest
// greet("Indresh"); // Hello Indresh

// // Example: Shopping discount
// function calculatePrice(price, discount = 0) {
//   return price - discount;
// }

// calculatePrice(1000);      // 1000
// calculatePrice(1000, 100); // 900

// // Sum of many numbers

// function sum(...numbers) {
//   let total = 0;

//   for (let n of numbers) {
//     total += n;
//   }

//   return total;
// }

// console.log(sum(10, 20));        // 30
// console.log(sum(10, 20, 30, 40)); // 100

// // Example: Cart total

// function cartTotal(...prices) {
//   return prices.reduce((sum, p) => sum + p, 0);
// }
// cartTotal(100, 200, 300); // 600

// // Used in:
// // shopping carts
// // analytics
// // dynamic inputs

// // | Feature  | Default             | Rest                |
// // | -------- | ------------------- | ------------------- |
// // | Purpose  | give fallback value | collect many values |
// // | Works on | single parameter    | multiple arguments  |
// // | Type     | normal variable     | array               |

// // Basic Example

// let arr = [10,20,40];
// arr.forEach(function(item)
// {
//     console.log(item);
// });

// // Same using arrow (modern way)

// arr.forEach(item => console.log(item));

// // ✅ Used in real projects
// // ✅ Very common in React

// // array.forEach(function(value, index, array) {})

// // | Parameter | Meaning         |
// // | --------- | --------------- |
// // | value     | current element |
// // | index     | position        |
// // | array     | original array  |

// let students = ["Amit", "Ravi", "Neha"];

// students.forEach((name, index) => {
//   console.log(index + 1 + ". " + name);
// });

// // Used in:
// // dashboards
// // reports
// // UI lists

// let users = [
//   { name: "Amit", age: 21 },
//   { name: "Ravi", age: 25 }
// ];

// users.forEach(user => {
//   console.log(user.name + " is " + user.age);
// });

// // | Situation                    | Use      |
// // | ---------------------------- | -------- |
// // | Just print or perform action | forEach  |
// // | Need new array               | map      |
// // | Need filtering               | filter   |
// // | Need break/continue          | for loop |

// let arr1 = [10, 20, 30];
// let _sum = 0;

// arr1.forEach(n => {
//   _sum += n;
// });

// console.log(_sum);

// // | Feature             | forEach | map       | filter    |
// // | ------------------- | ------- | --------- | --------- |
// // | Returns array       | ❌       | ✅         | ✅         |
// // | Length same         | ❌       | ✅         | ❌         |
// // | Purpose             | action  | transform | select    |
// // | Can chain           | ❌       | ✅         | ✅         |
// // | Used in React lists | ❌       | ✅         | sometimes |

// // Use forEach when:
// // printing
// // logging
// // side effects
// // updating something

// // Use map when:
// // transforming data
// // preparing UI lists
// // creating new array

// // Use filter when:
// // removing unwanted items
// // searching with condition
// // validation lists

// // 🔷 What is a Set in JavaScript?

// // A Set is a special object that stores unique values only.

// // 👉 No duplicates allowed
// // 👉 Order is maintained
// // 👉 Can store any data type

// let array = [1,2,3,3,2,1];
// console.log(array);

// let set = new Set(array);
// console.log(set);

// // ✅ Set automatically removes duplicates.

// // Method 1: Empty Set

// // let mySet = new Set();
// // console.log(mySet);

// // Method 2: Set with values
// // let mySet = new Set([10, 20, 30, 40]);
// // console.log(mySet);

// // ✅ add() → Add value

// let set_1 = new Set();
// set_1.add(10);
// set_1.add(20);
// set_1.add(30);
// console.log(set_1);

// // 👉 Duplicate will NOT be added
// set_1.add(10);
// console.log(set_1);// still one 10 only

// // ✅ delete() → Remove value
// // let set = new Set([10, 20, 30]);

// set_1.delete(20);

// console.log(set_1); // {10, 30}

// // ✅ has() → Check value exists or not

// // let set = new Set([10, 20, 30]);

// console.log(set_1.has(20)); // false
// console.log(set_1.has(30)); // true

// // ✅ size → Count elements
// console.log(set_1.size); // 2

// // ✅ clear() → Remove all elements
// set_1.clear();
// console.log(set_1); // empty set

// set_1.add(10);
// set_1.add(20);
// set_1.add(30);
// set_1.add(40);

// for(let value of set_1)
// {
//     console.log(value);
// }

// set_1.forEach(set=>{
// console.log(set);
// })

// // 🔷 4. Convert Set to Array
// // ✅ Method 1: Spread operator
// // let a = [...set_1];
// // console.log(a);

// // ✅ Method 2: Array.from()
// // let a = Array.from(set_1);
// // console.log(a);

// // 🔷 5. Remove Duplicates from Array
// let a = [10, 20, 20, 30, 30, 40];

// let unique = [...new Set(arr)];

// console.log(unique);
// // Output: [10, 20, 30, 40]

// // 🔷 6. Set with Different Data Types

// let set_2 = new Set();

// set_2.add(10);
// set_2.add("hello");
// set_2.add(true);
// set_2.add({name: "Indresh"});

// console.log(set_2);

// // Remove duplicate usernames

// let use = ["ram", "shyam", "ram", "john"];

// let uniqueUsers = [...new Set(use)];

// console.log(uniqueUsers);

// // Q1: Count unique numbers in array

// let num = [10,20,30,10,10,30,50];
// let uni = [...new Set(num)]
// let count = 0;
// for(x of uni )
// {
//     count++;
// }
// console.log(count);

// // Q2: Find common elements between two arrays using Set
// let arr_1 = [1, 2, 3, 4];
// let arr_2 = [3, 4, 5, 6];

// let set_11 = new Set(arr_1);
// let common = arr_2.filter(num=>set_11.has(num));
// console.log(common);

// // Q3: Remove duplicates from string characters
// let str = "programming";
// let result = [...new Set(str)].join("");
// console.log(result);

// // 🔷 What is an Object in JavaScript?

// // An object is a collection of key–value pairs.

// // 👉 key = property name
// // 👉 value = property value

// // Think of it like a real-world student record.

// let student = {
//   name: "Indresh",
//   age: 22,
//   city: "Bangalore"
// };

// // 🔷 1. Ways to Create Objects
// // ✅ Method 1: Object literal (MOST COMMON)

// // let person = {
// //   name: "Ram",
// //   age: 25
// // };

// // ✅ Method 2: Using new Object()
// let person = new Object();
// person.name = "Ram";
// person.age = 25;

// // ✅ Method 3: Constructor function
// function Student(name, age) {
//   this.name = name;
//   this.age = age;
// }
// let s1 = new Student("Indresh", 22);
// console.log(s1);

// // 🔷 2. Accessing Object Properties (Revision + Deep)

// let userss = {
//   name: "John",
//   age: 30
// };
// // ✅ Dot notation (BEST)
// console.log(userss.name);
// // ✅ Bracket notation (VERY IMPORTANT)
// console.log(user["age"]);

// // ✅ Case 1: Dynamic key
// let key = "name";

// console.log(user[key]); // Indresh

// // ✅ Case 2: Space in key
// // let obj = {
// //   "full name": "Indresh"
// // };

// // console.log(obj["full name"]);

// // ❌ Dot notation will fail here.

// // 3. Add Properties to Object

// // Objects are mutable.

// let car = {
//   brand: "BMW"
// };

// car.color = "black";

// console.log(car);

// // 🔷 4. Update Object Property
// let user_1 = {
//   name: "Ram",
//   age: 20
// };

// user_1.age = 21;

// console.log(user_1.age); // 21

// // 🔷 5. Delete Property
// // let user = {
// //   name: "Ram",
// //   age: 20
// // };

// delete user.age;

// console.log(user);

// // 🔷 6. Check Property Exists (IMPORTANT)
// // ✅ Method 1: in operator
// // let user = { name: "Ram" };

// console.log("name" in user); // true
// console.log("age" in user);  // false

// // ✅ Method 2: hasOwnProperty()
// console.log(user.hasOwnProperty("name"));

// // ✅ for...in loop
// let student_1 = {
//   name: "Indresh",
//   age: 22,
//   city: "Bangalore"
// };

// for (let key in student_1) {
//   console.log(key+":"+ student_1[key]);
// }
// console.log(Object.keys(student_1));
// console.log(Object.values(student_1));
// console.log(Object.entries(student_1));

// // 🔷 8. Nested Objects (VERY IMPORTANT 🔥)

// // Real-world objects are nested.

// let student_2 = {
//   name: "Indresh",
//   address: {
//     city: "Bangalore",
//     pincode: 560001
//   }
// };

// // console.log(student_2.address.city);

// // 🔷 9. Object Methods (Functions inside object)
// let user_2 = {
//   name: "Indresh",
//   greet: function () {
//     console.log("Hello " + this.name);
//   }
// };

// user_2.greet();

// // Q1: Count number of properties in object

// let user_3 = {
//     name: "Indresh",
//     age: 25,
//     place: "Chennai"
// };

// let counts = Object.keys(user_3).length;
// console.log(counts);

// // Q2: Find Highest Marks Student
// let student_101 = [
//     { name: "Ram", marks: 80 },
//     { name: "Sam", marks: 95 },
//     { name: "John", marks: 85 }
// ];

// let topStudent = student_101[0];

// for (let i = 1; i < student_101.length; i++) {
//     if (student_101[i].marks > topStudent.marks) {
//         topStudent = student_101[i];
//     }
// }

// console.log(topStudent);

// // ✅ Q3: Convert Object to Array

// let user_11 = {
//     name: "Indresh",
//     age: 25
// };
// console.log(Object.keys(user_11));

// // Q4: Merge Two Objects
// let obj1 = { name: "Indresh" };
// let obj2 = { age: 25 };
// let merged = { ...obj1, ...obj2 };

// console.log(merged);

// // | Question         | Method                  |
// // | ---------------- | ----------------------- |
// // | Count properties | Object.keys().length    |
// // | Highest marks    | Loop comparison         |
// // | Object → Array   | keys / values / entries |
// // | Merge objects    | Spread operator         |

// // 🔷 What is console in JavaScript?

// // The console is a debugging tool in the browser.

// // 👉 It helps you:

// // see values

// // find errors

// // test logic

// // debug code

// // Think:

// // console = your coding microscope 🔬

// // ✅ Purpose
// // Print normal messages.
// console.log("Hello");

// // ✅ Multiple values
// let nam = "Indresh";
// let age = 22;

// console.log(nam, age);

// // 🟡 2. console.error()
// // ✅ Purpose
// // Shows error message in red color
// console.error("Something went wrong");

// // 📌 Used for serious problems.
// // 🔥 Real use
// let balance = 0;
// if (balance <= 0) {
//   console.error("Insufficient balance");
// }

// // 🟡 3. console.warn()
// // ✅ Purpose
// // Shows warning (yellow color)
// console.warn("This is a warning");

// // 🔥 Real use
// let password = "12345";

// if (password.length < 6) {
//   console.warn("Weak password");
// }

// // 🟢 4. console.table() (VERY POWERFUL 🔥)
// // Used to display arrays/objects in table format.
// // ✅ Example with array
// let _arr = [10, 20, 30];
// console.table(_arr);

// // ✅ Example with objects (REAL WORLD)
// let _students = [
//   { name: "Ram", marks: 80 },
//   { name: "Shyam", marks: 90 }
// ];
// console.table(_students);

// // 🟣 5. console.time() and console.timeEnd()
// // ✅ Purpose
// // Measure how long code takes.
// // 🔥 Example
// console.time("loop");
// for (let i = 0; i < 1000000; i++) {
//   // some work
// }
// console.timeEnd("loop");

// // 🟣 6. console.clear()
// // ✅ Purpose
// // Clears the console.
// // console.clear();

// // 🟡 7. console.count()
// // ✅ Purpose
// // Counts how many times called.
// // 🔥 Example
// function clickBtn() {
//   console.count("Button clicked");
// }
// clickBtn();
// clickBtn();
// clickBtn();

// // 🟡 8. console.group() and console.groupEnd()
// // ✅ Purpose
// // Groups logs together.
// // 🔥 Example
// console.group("User Info");
// console.log("Name: Indresh");
// console.log("Age: 22");
// console.groupEnd();

// // 🟣 9. console.assert() (INTERVIEW BONUS ⭐)
// // ✅ Purpose
// // Prints error only if condition is false
// // 🔥 Example
// let _age = 15;
// console.assert(_age >= 18, "User is underage");

// // console.log("Step 1 reached");

// // if (!user) {
// //   console.error("User not found");
// // }

// // console.table(usersArray);

// function changeStyle()
// {
//     let txt = document.getElementById("text");

//     txt.style.color = 'red';
//     txt.style.backgroundColor = 'yellow';
//     txt.style.fontSize = '30px'
//     document.body.style.backgroundColor='grey';
// }

// function addClass()
// {
//     document.getElementById("msg").classList.add("big");
// }

// let p = document.createElement("p");
// p.innerText = "I am new paragraph";
// document.body.appendChild(p);

//     function addItem()
// {
//     let li = document.getElementById("list");
//     li.innerText = "New Item";
//     li.classList.add("li");
//     document.getElementById("list").appendChild(li);
// }

// let img = document.createElement("img");
// img.setAttribute('src','photo.jpg');
// img.setAttribute('width','200px');
// document.body.appendChild(img);

// function createCard()
// {
//     let card = document.createElement("div");
//     card.innerText = "Hello I am Card";
//     card.style.border = "2px solid black";
//     card.style.padding = "20px";
//     card.style.margin = "10px";
//     card.style.backgroundColor = "lightblue";
//     card.classList.add("list");
//     document.getElementById("container").appendChild(card);
// }

// function changeColor()
// {
//     document.getElementById("txt").classList.toggle("red");
// }
// function showHide()
// {
//     document.getElementById("box").classList.toggle("hide");
// }

// // Task 1 — Change Style (Easy)
// // 🎯 Goal: When button is clicked,
// // change the paragraph color to blue and font size to 30px.
// function addStyle()
// {
//     let p = document.getElementById("para");
//     p.style.color = "blue";
//     p.style.fontSize = "30px";
// }
// // 🟢 Task 2 — Add New Element (Easy)
// // 🎯 Goal: When button is clicked,
// // add a new <li> inside the list.

// function addItem() {
//     let li = document.createElement("li");
//     li.textContent = "New Item";
//     li.style.listStyle = "none"
//     document.getElementById("lis").appendChild(li);
// }
// // 🟡 Task 3 — Toggle Class (Medium)
// // 🎯 Goal: Button click should toggle dark mode.
// function changeMode()
// {
//     document.getElementById("hello").classList.toggle("dark");
//     // document.body.classList.toggle("dark");
// }

// // 🟡 Task 4 — Create Card Dynamically (Medium ⭐)
// // 🎯 Goal: Each click creates a new card.
// function addCard()
// {
//     let card = document.createElement("div");
//     card.innerText = "Dynamic Card";
//     card.style.backgroundColor = "lightgreen";
//     card.style.padding = "15px";
//     card.style.margin = "10px";
//     document.getElementById("cont").appendChild(card);
// }

// // 🔴 Task 5 — Image Creator (Advanced 🔥)
// // 🎯 Goal: When button clicked, create an image dynamically.
// function changeImage()
// {
//     let img = document.createElement("img");
//     img.setAttribute('src','photo.jpg');
//     img.setAttribute('width','200px');
//     img.style.border = "2px solid black";
//     img.style.padding = "2px"
//     let a = document.getElementById("imgBox").appendChild(img);
//     a.style.padding = "5px"
//     a.style.marginInline = "8px"
// }

// 🔴 Task 6 — Input → List (Real DOM Power 🚀)
// 🎯 Goal: Whatever user types should be added to list.
// function addTask() {
//     let input = document.getElementById("Input");
//     let text = input.value;
//     if (text.trim() === "") {
//         alert("Please enter a task");
//         return;
//     }
//     let li = document.createElement("li");
//     li.textContent = text;
//     li.style.listStyle = "none";
//     let delBtn = document.createElement("button");
//     delBtn.textContent = "Delete";
//     li.appendChild(delBtn);
//     delBtn.onclick = function()
//     {
//         li.remove();
//     }
//     delBtn.style.marginLeft = "10px";
//     document.getElementById("taskList").appendChild(li);
//     input.value = "";
// }

// let n = 0;
// let intervalId;

// document.getElementById("start").addEventListener("click", function () {
//   intervalId = setInterval(() => {
//     n++;
//     document.getElementById("num").textContent = n;
//   }, 1000);
// });

// document.getElementById("stop").addEventListener("click", function () {
//   clearInterval(intervalId);
// });

// document.getElementById("reset").addEventListener("click", function () {
//   clearInterval(intervalId);
//   n = 0;
//   document.getElementById("num").textContent = n;
// });

// let hr = 0;
// let min = 0;
// let sec = 0;
// let timer = null;
// document.getElementById("start").addEventListener('click', function(){
//     if(timer != null)
//         return;
//     timer = setInterval(runStopWatch,1000);
// })
// document.getElementById("stop").addEventListener("click", function () {
//   clearInterval(timer);
//   timer = null;
// });
// document.getElementById("reset").addEventListener("click", function () {
//   clearInterval(timer);
//   timer = null;
//   hr = 0;
//   min = 0;
//   sec = 0;
//   document.getElementById("time").textContent = "00 : 00 : 00";
// });
// function runStopWatch()
// {
//     sec++;
//     if(sec === 60)
//     {
//         sec = 0;
//         min++;
//     }
//     if(min === 60)
//     {
//         min = 0;
//         hr++;
//     }
//     document.getElementById("time").textContent = format(hr)+":"+format(min)+":"+format(sec);
//     function format(num)
//     {
//         return num < 10 ? "0"+ num:num;
//     }
// }

// function updateClock() {
//   let now = new Date();

//   let hr = now.getHours();
//   let min = now.getMinutes();
//   let sec = now.getSeconds();

//   let ampm = hr >= 12 ? "PM" : "AM";

//   hr = hr % 12;
//   hr = hr ? hr : 12; // 0 becomes 12

//   document.getElementById("clock").textContent =
//     format(hr) + " : " + format(min) + " : " + format(sec) + " " + ampm;
// }

// setInterval(updateClock, 1000);

// function format(num) {
//   return num < 10 ? "0" + num : num;
// }

// let timer = null;
// let timeLeft = 0;

// const inputBox = document.getElementById("secondsInput");
// const display = document.getElementById("display");

// // START
// document.getElementById("startBtn").addEventListener("click", function () {
//   if (timer !== null) return; // prevent multiple timers

//   timeLeft = Number(inputBox.value);

//   if (timeLeft <= 0 || isNaN(timeLeft)) {
//     alert("Enter valid seconds");
//     return;
//   }

//   display.textContent = format(timeLeft);

//   inputBox.value = "";        // ✅ clear input
//   inputBox.disabled = true;   // ✅ optional UX improvement

//   timer = setInterval(runCountdown, 1000);
// });

// // STOP
// document.getElementById("stopBtn").addEventListener("click", function () {
//   clearInterval(timer);
//   timer = null;
// });

// // RESET
// document.getElementById("resetBtn").addEventListener("click", function () {
//   clearInterval(timer);
//   timer = null;
//   timeLeft = 0;

//   display.textContent = "00";
//   inputBox.value = "";
//   inputBox.disabled = false; // ✅ enable again
// });

// // MAIN LOGIC
// function runCountdown() {
//   if (timeLeft <= 0) {
//     clearInterval(timer);
//     timer = null;
//     alert("Time's up!");
//     inputBox.disabled = false;
//     return;
//   }

//   timeLeft--;
//   display.textContent = format(timeLeft);
// }

// // formatting
// function format(num) {
//   return num < 10 ? "0" + num : num;
// }

// callBack Function

// 🧠 What is a Callback Function?
// 👉 A callback is simply:
// A function passed into another function to run later
// 🔹 Simple definition
// A callback is a function that is:
// passed as an argument
// called inside another function

// function greet(name)
// {
//   console.log("Hello" + name);
// }
// function user(p)
// {
//   console.log("hi")
//   p("Indresh");
// }
// user(greet);

// function add(a,b)
// {
//   return a+b;
// }
// function clac(a,b,op)
// {
//   let r = op(a,b);
//   console.log(r);
// }
// clac(6,6,add);

// function process(callback)
// {
//   callback();
// }
// process(function(){
//   console.log("I am CallBack");
// });

// setTimeout(function () {
//   console.log("Runs after 2 seconds");
// }, 2000);

// 🟢 Practice 1 — Simple Callback
// Create:
// function sayBye(name)
// function process(callback)
// Expected output:
// Bye Indresh

// function sayBye(name)
// {
//   console.log("Bye"+" "+name);
// }
// function process(callback)
// {
//   callback("Indresh");
// }
// process(sayBye);

// 🟢 Practice 2 — Math Operation
// Create:
// multiply function
// calculate function using callback
// Test with numbers.

// function multiply(a,b)
// {
//   return a*b;
// }
// function calculate(a,b,op)
// {
//   let r = op(a,b);
//   console.log(r);
// }
// calculate(5,5,multiply);

// 🟢 Practice 3 — Custom Timer
// Create a function:
// runAfterDelay(callback, delay)
// It should run callback after delay.
// function runAfterDelay(callback, delay) {
//     setTimeout(callback, delay);
// }
// runAfterDelay(function () {
//     console.log("This runs after 2 seconds");
// }, 2000);

// 🟢 Practice 4 — Array Callback
// Using forEach:
// Print square of each number.
// Input:
// [2,4,6]
// Output:
// 4
// 16
// 36

// const numbers = [2, 4, 6];

// numbers.forEach(function (num) {
//     console.log(num * num);
// });

// const arr = [1, 2, 3];

// arr.forEach((num, index) => {
//     setTimeout(() => {
//         console.log(num);
//     }, index * 1000);
// });

// Task:
// Function: processOrder
// It should:
// print "Order received"
// then call a callback
// Callback should print "Order shipped"
// function order(o)
// {
//   console.log("Order shipped");
// }
// function processOrder(a)
// {
//   console.log("Order received");
//   a();
// }
// processOrder(order);

// Create:
// Function: downloadFile
// prints "Downloading..."
// after that calls callback with message "File downloaded"
// Callback function should print the message

// function downloadFile(callback) {
//   console.log("Downloading...");
//   callback("File downloaded");
// }

// function showMessage(msg) {
//   console.log(msg);
// }

// downloadFile(showMessage);

// Create function calculateSquare
// takes number
// calculates square
// sends result to callback

// function calculateSquare(number, callback) {
//     const result = number * number;
//     callback(result);
// }
// calculateSquare(5, function(result) {
//     console.log("Square is: " + result);
// });

// let startTime;
// let reaction;
// const box = document.getElementById("box");
// document.getElementById("startBtn").addEventListener('click', function(){
//   box.style.background = "red";
//   document.getElementById("result").textContent = "";
//   startTime = null;
//   console.log("Game Started");
//   let a = Math.random() * 4000 + 1000;
//   console.log(a);
//   setTimeout(()=>{
//     box.style.background = "green";
//     startTime = Date.now();
//   },a);
// });
// box.addEventListener("click", () => {
//   if (!startTime) {
//     document.getElementById("result").textContent = "Too early! Wait for green.";
//     return;
//   }
//   reaction = Date.now() - startTime;
//   document.getElementById("result").textContent = reaction + " ms";
//   box.style.background = "red";
//   startTime = null;
// });

// Higher Order Function
// Function takes another function
// function greet(name)
// {
//   console.log("Hello" + name);
// }
// function processUser(callback)
// {
//   callback("Indresh");
// }
// processUser(greet);

// Function returns another function
// function outer()
// {
//   return function()
//   {
//     console.log("I am inner function");
//   };
// }
// let result = outer();
// result();

//🟢 Practice 1 — Custom HOF
// Create:
// function calculate(a, b, operation)
// Test with:
// add
// multiply

// function  add(a,b)
// {
//   return a+b;
// }
// function multiply(a,b)
// {
//   return a*b;
// }

// function calculate(a, b, operation)
// {
//   let res = operation(a,b);
//   console.log(res);
// }
// calculate(5,5,add);
// calculate(5,5,multiply);

// 🟢 Practice 2 — Use map
// Input:
// [5, 10, 15]
// Output:
// [10, 20, 30]

// let arr = [5,10,15];
// let res_arr = arr.map(ele => ele*2);
// console.log(res_arr);

// 🟢 Practice 3 — Use filter
// Input:
// [12, 5, 8, 20, 3]
// Output:
// numbers greater than 10

// let r = [12,5,8,20,3];
// let res = r.filter(function(num){
//   return num > 10;
// } );
// if (res)
// {
//   console.log("numbers greater than 10");
// }
// console.log(res);

// 🟢 Practice 4 — Use reduce
// Find total of:
// [100, 200, 300]

// let b = [100, 200, 300];
// let sum = b.reduce(function(acc, curr){
//   return acc + curr;
// }, 0);
// console.log(sum);

// 🟢 Practice 5 — Return Function
// Create:
// function multiplier(x)
// It should return a function that multiplies by x.
// Example:
// let double = multiplier(2);
// double(5) → 10

// function multiplier(x)
// {
//   return function(num)
//   {
//     return num * x;
//   };
// }
// let double = multiplier(2);
// console.log(double);
// console.log(double(5));

// Closure
// A closure is when a function remembers variables from its outer function even after the outer function has finished executing.
// In simple words:
// 👉 Inner function remembers outer function variables.

// function outer()
// {
//   let name = "Indresh";
//   function inner()
//   {
//     console.log(name);
//   }
//   return inner;
// }
// let _ans = outer();
// _ans();

// Step 1
// outer()
// Inside outer:
// name = "Indresh"

// Step 2
// Outer returns the inner function:
// return inner
// So:
// result = inner function

// Step 3
// Now we call:
// result()
// Even though outer finished execution,
// inner still remembers:
// name = "Indresh"

// Output:
// Indresh

// This memory is called Closure.

// Global Scope (Lexical Environment 1)
// const globalVar = 'I am global';

// function outerFunction() {
//   // outerFunction Scope (Lexical Environment 2)
//   const outerVar = 'I am outer';

//   function innerFunction() {
//     // innerFunction Scope (Lexical Environment 3)
//     const innerVar = 'I am inner';

//     console.log(globalVar); // Accesses Global scope
//     console.log(outerVar);  // Accesses outerFunction scope
//     console.log(innerVar);  // Accesses its own scope
//   }

//   innerFunction();
// }

// outerFunction();

// function counter()
// {
//   let count = 0;
//   return function()
//   {
//     count++;
//     console.log(count);
//   };
// }
// let increment = counter();
// increment();
// increment();

// Real Life Use — Private Variables
// Closures help create private data.

// function bankAccount()
// {
//   let bal = 1000;
//   return{
//     deposit(amount)
//     {
//       bal = bal + amount;
//       console.log(`After Deposit the amount Balance : ${bal}`);
//     },
//     withdraw(amount)
//     {
//       bal = bal - amount;
//       console.log(`After Withdraw the amount Balance: ${bal}`);
//     },
//     checkBalance()
//     {
//       console.log(`Balance : ${bal}`);
//     }
//   };
// }
// let account = bankAccount();
// account.checkBalance();
// account.deposit(500);
// account.withdraw(200);

// Function Factory
// Closures can create functions dynamically.

// function multiplier(x)
// {
//   return function(num)
//   {
//     return num * x;
//   };
// }
// let dbl = multiplier(2);
// let tri = multiplier(3);
// console.log(dbl(5));
// console.log(tri(5));

// Practice 1 — Simple Closure
// Create:
// function greeting(name)
// Return a function that prints:
// Hello <name>
// Example:
// let greet = greeting("Indresh");
// greet();
// Output:
// Hello Indresh

// function greeting(name)
// {
//   return function()
//   {
//     return `Hello ${name}`;
//   }
// }
// let g = greeting("Indresh");
// console.log(g());

// 🟢 Practice 2 — Counter
// Create a function:
// createCounter()
// Each call should increase count.
// Expected:
// 1
// 2
// 3

// function createCounter()
// {
//   let count = 0;
//   return function()
//   {
//     count++;
//     console.log(`Counter is : ${count}`);
//   }
// }
// let count = createCounter();
// count();
// count();
// count();
// count();

// 🟢 Practice 3 — Power Function
// Create:
// power(n)
// Return function that calculates power.
// Example:
// let square = power(2)
// square(5)
// Output
// 25

// function power(n)
// {
//   return function(num)
//   {
//     return num ** num;
//   }
// }
// let square = power(2);
// console.log(square(5));

// 🟢 Practice 4 — Secret Message
// Create:
// secret(msg)
// Return function that prints message.
// Example
// let s = secret("JavaScript is fun");
// s();

// function secret(msg)
// {
//   return function()
//   {
//     return msg;
//   }
// }
// let s = secret("JavaScript is fun");
// console.log(s());

//Closure = A function that remembers variables from its
// outer function even after the outer function has finished executing.

// 🟢 Question 1
// Create a login system
// createLogin(password)
// Return a function that checks password.
// Example:
// let login = createLogin("1234")
// login("1234") → Access Granted
// login("0000") → Wrong Password

// function createLogin(password)
// {
//   let check = password;
//   return function(p)
//   {
//     if(check === p)
//     {
//       console.log("Access Granted");
//     }
//     else
//     {
//       console.log("Wrong Password");
//     }
//   }
// }
// let login = createLogin("1234")
// login("0000");

// 🟢 Question 2
// Create like counter
// createLike()
// Every call increases likes.
// 1 like
// 2 likes
// 3 likes

// function createLike()
// {
//   let like = 0;
//   function likes()
//   {
//     like++;
//     return like===1 ? like+" "+"Like" : like +" "+"Likes";
//   }
//   return likes;
// }
// let like = createLike();
// console.log(like());
// console.log(like());
// console.log(like());

// 🟢 Question 3
// Create discount calculator
// createDiscount(10)
// Returns function that applies 10% discount.
// Example:
// let discount = createDiscount(10)
// discount(500)
// Output
// 450

// function createDiscount(percent)
// {
//   return function(price)
//   {
//     let discount = (price * percent) / 100;
//     return price - discount;
//   }
// }
// let discount = createDiscount(10);

// console.log(discount(500));
// let start_time;
// let end_time;
// let react_time;

// let best = Infinity;

// let start = document.getElementById("startBtn");
// let box = document.getElementById("box");
// let result = document.getElementById("result");
// let bestScoreText = document.getElementById("best_score");

// box.style.position = "absolute";

// start.addEventListener("click", function () {
//   box.style.display = "none";
//   result.textContent = "Wait for the box...";

//   let delay = Math.random() * 3000 + 1000;

//   setTimeout(() => {
//     let topPos = Math.random() * 400;
//     let leftPos = Math.random() * 400;

//     let r = Math.floor(Math.random() * 255);
//     let g = Math.floor(Math.random() * 255);
//     let b = Math.floor(Math.random() * 255);

//     box.style.backgroundColor = `rgb(${r},${g},${b})`;

//     box.style.top = topPos + "px";
//     box.style.left = leftPos + "px";

//     box.style.display = "block";

//     start_time = new Date().getTime();
//   }, delay);
//   start.disabled = true;
// });

// box.addEventListener("click", function () {
//   end_time = new Date().getTime();

//   react_time = ((end_time - start_time) / 1000).toFixed(3);

//   if (react_time < best) {
//     best = react_time;
//   }

//   result.textContent = `Your reaction time: ${react_time} seconds`;

//   bestScoreText.textContent = `Best Score: ${best} seconds`;

//   box.style.display = "none";
//   start.disabled = false;
// });

// What is this in JavaScript?

// this refers to the object that is currently executing the function.
// In simple words:
// this → who is calling the function

// console.log(this);
// console.log(this === window);

// // this Inside a Regular Function

// function show()
// {
//     console.log(this);
// }
// show();
// output:
// window
// Why?
// Because the function is called by the global object.

// this Inside an Object Method

// let user = {
//     name: "Indresh",
//     age: 21,
//     greet: function()
//     {
//         console.log(this.name);
//     }
// }
// user.greet();

// with this -> {name: 'Indresh', age: 21, greet: ƒ}

// this in Arrow Functions
// Arrow functions do NOT create their own this.

// let _user = {
//     name: "Indresh",
//     greet: function(){
//         let arrow = () =>{
//             console.log(this.name);
//         }
//         arrow();
//     }

// }
// user.greet();

// Normal Function
// this depends on who calls the function.

// Arrow Function
// this depends on where the function is written.

// let btn = document.getElementById("btn");

// btn.addEventListener("click", function(){
//   console.log(this);
// });

// Output:

// <button>

// Because:

// this → the element that triggered the event

// btn.addEventListener("click", function(){
//   this.style.background = "red";
//   this.style.color = "white";
// });

// Here:
// this = button element

// this with Constructor Functions

// function Person(name,age)
// {
//     this.name = name;
//     this.age = age;
// }

// let p1 = new Person("Indresh",21);
// console.log(p1.name);
// console.log(p1.age);

// this with call, apply, bind

// function greet()
// {
//     console.log("Hello" +" "+ this.name);
// }
// let __user = {
//     name: "Indresh"
// }
// greet.call(__user);

// Real World Example
// Example: Shopping Cart

// let cart = {
//     items: 0,
//     addItems()
//     {
//         this.items++;
//         console.log("Items: ", this.items);
//     }
// }
// cart.addItems();
// cart.addItems();

// let obj = {
//   name: "Indresh",

//   show: function(){
//     console.log(this.name);
//   }
// }

// let fn = obj.show;

// fn();

// Output:
// undefined
// Why?
// Because fn() is called by window, not obj.
// So:
// this → window

// call, apply, and bind methods.
// (You typed blind, but it is bind).
// These methods are used to control
// the value of this manually.

// let person1 = {
//     name: "Indresh"
// };
// let person2 = {
//     name: "Rahul"
// };
// function greet()
// {
//     console.log("Hello" + this.name);
// }
// greet.call(person1);
// greet();

// function greet(city)
// {
//     console.log("Hello" +" "+ this.name +" "+ "from"+" " + city);
// }
// let ___user = {
//     name: "Indresh"
// };
// greet.call(___user, "Bangalore");

// function greet(city, country)
// {
//     console.log(this.name + " "+"from"+" "+city+" "+", "+country);
// }
// let ____user = {
//     name: "Indresh"
// }
// // greet.apply(____user,["Bangalore", "India"]);

// function gret()
// {
//     console.log("Hello " + this.name);
// }
// let _____user = {
//     name: "Indresh"
// };
// let greetUser = gret.bind(_____user);
// greetUser();

// call  → executes immediately
// apply → executes immediately
// bind  → returns a new function

// | Method | Executes Immediately | Arguments |
// | ------ | -------------------- | --------- |
// | call   | Yes                  | Normal    |
// | apply  | Yes                  | Array     |
// | bind   | No                   | Normal    |

// function sayHello()
// {
//     console.log("Hello " + this.name);
// }
// sayHello.call(person1);
// sayHello.call(person2); // This is called method borrowing.

// let numbers = [5, 10, 20, 50];
// let max = Math.max.apply(null, numbers);
// console.log(max);

// let u = {
//   name: "Indresh",

//   showName(){
//     console.log(this.name);
//   }
// };

// // let btn = document.getElementById("btn");

// btn.addEventListener("click", u.showName.bind(u));

// // call → call the function immediately
// // apply → same as call but arguments in array
// // bind → create a new function with fixed this

// function show(){
//   console.log(this.name);
// }

// let ur = {
//   name: "Indresh"
// };

// show.call(ur);

// function add(a,b){
//   return a + b;
// }

// console.log(add.apply(null,[5,10]));

// let use = {
//   name: "Indresh",

//   greet(){
//     console.log("Hello " + this.name);
//   }
// }

// setTimeout(use.greet,1000);

// Optional Chaining

// let user = {
//   name: "Indresh",
//   address: {
//     city: "Bangalore"
//   }
// };
// console.log(user.address.city);

// let user = {
//   name: "Indresh"
// };

// console.log(user.address?.city);

// If value before ?. is null or undefined
// → stop and return undefined

// let user = {
//   name: "Indresh",
//   address: {
//     city: "Bangalore"
//   }
// };

// console.log(user.address?.city);
// console.log(user.contact?.phone);

// | Method          | Use          |
// | --------------- | ------------ |
// | `new Date()`    | current date |
// | `getFullYear()` | year         |
// | `getMonth()`    | month        |
// | `getDate()`     | day          |
// | `getHours()`    | hour         |
// | `getMinutes()`  | minutes      |
// | `getSeconds()`  | seconds      |
// | `getTime()`     | timestamp    |

// setInterval(() => {
//   let now = new Date();

//   let h = now.getHours();
//   let m = now.getMinutes();
//   let s = now.getSeconds();

//   console.log(h + ":" + m + ":" + s);
// },1000);

// let r = Math.floor(Math.random()*255);
// let g = Math.floor(Math.random()*255);
// let b = Math.floor(Math.random()*255);

// document.body.style.background = `rgb(${r},${g},${b})`;

// let name = "Indresh";

// let username = name.toLowerCase() + Math.floor(Math.random()*1000);

// console.log(username);

// let email = "test@gmail.com";

// console.log(email.includes("@"));

// Math.random()
// Math.floor()
// Math.ceil()
// Math.round()
// Math.max()
// Math.min()
// Math.sqrt()
// Math.pow()
// ==============================
// length
// toUpperCase()
// toLowerCase()
// includes()
// startsWith()
// endsWith()
// indexOf()
// slice()
// replace()
// trim()
// split()

// console.log("5" + 2);
// console.log("5" - 2);
// console.log("5" * 2);
// console.log("5" / 2);

// console.log(10 + "5");105
// console.log(10 - "5");5
// console.log("10" + "5");105
// console.log("10" - "5");5

// console.log([] + []);
// console.log([] + {});
// console.log({} + []);

// | Method        | Use                 |
// | ------------- | ------------------- |
// | alert()       | popup message       |
// | prompt()      | input from user     |
// | confirm()     | yes/no confirmation |
// | setTimeout()  | run after delay     |
// | setInterval() | run repeatedly      |
// | open()        | open new tab        |
// | location      | page redirect       |
// | reload()      | refresh page        |
// | localStorage  | store browser data  |

// var a = 10;

// function test(){
//   var b = 20;
// }

// console.log(window.a);
// console.log(window.b);

// var a = 10;

// function demo(){
//   console.log(a);
//   a = 20;
// }

// demo();

// let btn = document.getElementById("btn");
// let users = document.getElementById("users");

// btn.addEventListener("click", function () {
//   let xhr = new XMLHttpRequest();

//   xhr.open("GET", "https://jsonplaceholder.typicode.com/users", true);

//   xhr.send();

//   xhr.onload = function () {
//     let data = JSON.parse(xhr.responseText);

//     data.forEach(function (user) {
//       let li = document.createElement("li");

//       li.textContent = user.name;

//       users.appendChild(li);
//     });
//   };
// });

// btn.addEventListener("click", function () {
//   let xhr = new XMLHttpRequest();
//   xhr.open("GET", "https://jsonplaceholder.typicode.com/posts", true);
//   xhr.send();
//   xhr.onload = function () {
//     let data = JSON.parse(xhr.responseText);
//     data.forEach(function (post) {
//       let li = document.createElement("li");
//       li.textContent = post.title;
//       users.appendChild(li);
//     });
//   };
// });

// let btn = document.getElementById("special");
// let dataele = document.getElementById("data");

// text file
// btn.addEventListener('click', loadData)
// function loadData()
// {
//   let xhr = new XMLHttpRequest();
//   xhr.open('GET','test.txt',true);
//   xhr.send()
//   xhr.onprogress = function()
//   {
//     dataele.innerText = "Loading...";
//   }
//   xhr.onload = function()
//   {
//     dataele.innerText = xhr.responseText;
//   }
// }

// JSON file
// btn.addEventListener("click", loadData);
// function loadData() {
//   let xhr = new XMLHttpRequest();
//   xhr.open("GET", "Country.json", true);
//   xhr.send();
//   xhr.onprogress = function () {
//     dataele.innerText = "Loading...";
//   };
//   xhr.onload = function () {
//     if (xhr.status === 200) {
//       let result = xhr.responseText;
//       result = JSON.parse(result);
//       console.log(xhr.responseText);
//       console.log(result);
//       let str = `<table border = 2px ><tr>`;
//       for (key in result) {
//         str = str + `<th>${key}</th>`;
//       }
//       str = str + `</tr><tr>`;
//       for (key in result) {
//         str = str + `<td>${result[key]}</td>`;
//       }
//       str = str + `</tr></table>`;
//       dataele.innerHTML = str;
//     }
//     else
//     {
//       dataele.innerHTML = "No File Found."
//     }
//   };
// }

// API DISPLAY DATA

// let btn = document.getElementById("special");
// let dataele = document.getElementById("data");

// btn.addEventListener("click", loadData);

// function loadData() {
//   let xhr = new XMLHttpRequest();

//   xhr.open("GET", "https://restcountries.com/v3.1/name/usa", true);
//   xhr.send();

//   xhr.onprogress = function () {
//     dataele.innerText = "Loading...";
//   };

//   xhr.onload = function () {
//     if (xhr.status === 200) {
//       let result = JSON.parse(xhr.responseText);
//       let [country] = result;

//       dataele.innerHTML = `
//         <img src="${country.flags.png}" alt="flag" width="200">
//       `;

//       console.log(country);
//     } else {
//       dataele.innerText = "Invalid Request.";
//     }
//   };
// }

// 👉 AJAX = Asynchronous JavaScript And XML

// 👉 Simple meaning:

// AJAX allows your webpage to talk to a server without reloading the page
// 🧠 Example (Real Life)
// Think of:
// Instagram loading new posts when you scroll
// Amazon showing products instantly
// Google search suggestions while typing
// 👉 These use AJAX.

// ❌ Without AJAX:
// Click button → Page reloads → Data comes
// ✅ With AJAX:
// Click button → Data comes instantly → No reload

// 💡 Benefits:
// Faster UI ⚡
// No page reload 🔄
// Better user experience 😍
// Works in background

// 1. Create request object
// 2. Open connection
// 3. Send request
// 4. Server processes request
// 5. Get response
// 6. Update UI

// let xhr = new XMLHttpRequest(); // Step 1
// let dataele = document.getElementById("data");

// xhr.open("GET", "https://jsonplaceholder.typicode.com/posts", true); // Step 2

// xhr.onreadystatechange = function () { // Step 3
//     if (xhr.readyState === 4 && xhr.status === 200) {
//         let [data] = JSON.parse(xhr.responseText); // Step 4
//         dataele.innerText = `${data.userId}`;
//         console.log(data); // Step 5
//     }
// };

// xhr.send(); // Step 6

// document.getElementById("btn").addEventListener("click", function () {
//   let xhr = new XMLHttpRequest();

//   xhr.open("GET", "https://jsonplaceholder.typicode.com/users", true);

//   xhr.onload = function () {
//     if (xhr.status === 200) {
//       let users = JSON.parse(xhr.responseText);
//       console.log(users);

//       let output = "";

//       users.forEach((user) => {
//         output += `<li>${user.name}</li>`;
//       });

//       document.getElementById("list").innerHTML = output;
//     }
//   };

//   xhr.send();
// });

// let btn = document.getElementById("btn");
// let data = document.getElementById("data");
// let xhr = new XMLHttpRequest();
// btn.addEventListener('click', function(){
//   xhr.open("GET","https://jsonplaceholder.typicode.com/posts",true)
//   xhr.send();
//   xhr.onload = function()
//   {
//     if(xhr.status===200)
//     {
//       let posts = JSON.parse(xhr.responseText);
//       console.log(posts);
//       posts.forEach(post => {
//         data.innerHTML = ` <p>${post.title}</p>`
//       });
//     }
//   }
// })

// let xhr = new XMLHttpRequest();

// xhr.open("GET", "https://jsonplaceholder.typicode.com/posts", true);

// xhr.onload = function () {
//     if (xhr.status === 200) {
//         let posts = JSON.parse(xhr.responseText);

//         posts.forEach(post => {
//             console.log(post.title);
//         });
//     }
// };

// xhr.send();

// document.getElementById("btn").addEventListener("click", function () {

//     let xhr = new XMLHttpRequest();

//     xhr.open("GET", "https://jsonplaceholder.typicode.com/users", true);

//     xhr.onload = function () {
//         if (xhr.status === 200) {

//             let users = JSON.parse(xhr.responseText);

//             let output = "";

//             users.forEach(user => {
//                 output += `<li>${user.name}</li>`;
//             });

//             document.getElementById("list").innerHTML = output;
//         }
//     };

//     xhr.send();
// });

// let xhr = new XMLHttpRequest();

// xhr.open("GET", "https://jsonplaceholder.typicode.com/posts", true);

// xhr.onload = function () {
//     if (xhr.status === 200) {
//         let posts = JSON.parse(xhr.responseText);

//         posts.forEach(post => {
//             console.log(post.title);
//         });
//     }
// };

// xhr.send();

// document.getElementById("btn").addEventListener("click", function () {

//     let xhr = new XMLHttpRequest();

//     xhr.open("GET", "https://jsonplaceholder.typicode.com/users", true);

//     xhr.onload = function () {
//         if (xhr.status === 200) {

//             let users = JSON.parse(xhr.responseText);

//             let output = "";

//             users.forEach(user => {
//                 output += `<li>${user.name}</li>`;
//             });

//             document.getElementById("list").innerHTML = output;
//         }
//     };

//     xhr.send();
// });

// let usersData = [];

// function fetchUsers() {
//     let xhr = new XMLHttpRequest();

//     xhr.open("GET", "https://jsonplaceholder.typicode.com/users", true);

//     xhr.onload = function () {
//         if (xhr.status === 200) {
//             usersData = JSON.parse(xhr.responseText);
//         }
//     };

//     xhr.send();
// }

// // Call once when page loads
// fetchUsers();

// document.getElementById("search").addEventListener("input", function () {

//     let value = this.value.toLowerCase();

//     let filtered = usersData.filter(user =>
//         user.name.toLowerCase().includes(value)
//     );

//     displayUsers(filtered);
// });

// function displayUsers(users) {
//     let output = "";

//     users.forEach(user => {
//         output += `<li>${user.name}</li>`;
//     });

//     document.getElementById("results").innerHTML = output;
// }

// document.getElementById("loadBtn").addEventListener("click", function () {

//     let xhr = new XMLHttpRequest();

//     xhr.open("GET", "https://jsonplaceholder.typicode.com/posts", true);

//     xhr.onload = function () {
//         if (xhr.status === 200) {

//             let posts = JSON.parse(xhr.responseText);

//             let output = "";

//             posts.slice(0, 10).forEach(post => {
//                 output += `<li>${post.title}</li>`;
//             });

//             document.getElementById("postList").innerHTML = output;
//         }
//     };

//     xhr.send();
// });

// let currentPage = 1;
// let limit = 5;

// function loadPosts() {

//     let xhr = new XMLHttpRequest();

//     let url = `https://jsonplaceholder.typicode.com/posts?_page=${currentPage}&_limit=${limit}`;

//     xhr.open("GET", url, true);

//     xhr.onload = function () {
//         if (xhr.status === 200) {

//             let posts = JSON.parse(xhr.responseText);

//             let output = "";

//             posts.forEach(post => {
//                 output += `<li><b>${post.title}</b><br>${post.body}</li>`;
//             });

//             document.getElementById("list").innerHTML = output;
//         }
//     };

//     xhr.send();
// }

// // Initial load
// loadPosts();

// // Next button
// document.getElementById("nextBtn").addEventListener("click", function () {
//     currentPage++;
//     loadPosts();
// });

// // Prev button
// document.getElementById("prevBtn").addEventListener("click", function () {
//     if (currentPage > 1) {
//         currentPage--;
//         loadPosts();
//     }
// });

// function fetchData() {

//     let xhr = new XMLHttpRequest();

//     xhr.open("GET", "https://jsonplaceholder.typicode.com/posts?_limit=5", true);

//     xhr.onload = function () {
//         if (xhr.status === 200) {

//             let posts = JSON.parse(xhr.responseText);

//             let output = "";

//             posts.forEach(post => {
//                 output += `<li>${post.title}</li>`;
//             });

//             document.getElementById("data").innerHTML = output;
//         }
//     };

//     xhr.send();
// }

// // Run every 5 seconds
// setInterval(fetchData, 5000);

// // First call immediately
// fetchData();

// let loadBtn = document.getElementById("loadBtn");
// let clearBtn = document.getElementById("clearBtn");
// let output = document.getElementById("output");
// let searchInput = document.getElementById("search");

// let allUsers = [];

// // 🔥 Load Users
// loadBtn.addEventListener("click", function () {

//     let xhr = new XMLHttpRequest();

//     loadBtn.disabled = true;

//     // Loader animation
//     output.innerHTML = `<div class="loader"></div>`;

//     xhr.open("GET", "https://jsonplaceholder.typicode.com/users", true);

//     xhr.onload = function () {

//         loadBtn.disabled = false;

//         if (xhr.status === 200) {

//             allUsers = JSON.parse(xhr.responseText);
//             displayUsers(allUsers);

//         } else {
//             output.innerHTML = "Failed to load users";
//         }
//     };

//     xhr.onerror = function () {
//         loadBtn.disabled = false;
//         output.innerHTML = "Network Error";
//     };

//     xhr.send();
// });

// // 🔥 Highlight Function
// function highlightText(text, search) {
//     if (!search) return text;

//     let regex = new RegExp(`(${search})`, "gi");
//     return text.replace(regex, `<span class="highlight">$1</span>`);
// }

// // 🔥 Display Users
// function displayUsers(users) {

//     let searchValue = searchInput.value.toLowerCase();

//     if (users.length === 0) {
//         output.innerHTML = "<h3>No users found 😢</h3>";
//         return;
//     }

//     let result = "";

//     users.forEach(user => {

//         let name = highlightText(user.name, searchValue);
//         let email = highlightText(user.email, searchValue);

//         result += `
//             <div class="card">
//                 <h3>${name}</h3>
//                 <p>Email: ${email}</p>
//                 <p>Phone: ${user.phone}</p>
//             </div>
//         `;
//     });

//     output.innerHTML = result;
// }

// // 🔥 Clear Users
// clearBtn.addEventListener("click", function () {
//     output.innerHTML = "";
//     searchInput.value = "";
// });

// // 🔥 Search (Name + Email)
// searchInput.addEventListener("input", function () {

//     let value = this.value.toLowerCase();

//     let filtered = allUsers.filter(user =>
//         user.name.toLowerCase().includes(value) ||
//         user.email.toLowerCase().includes(value)
//     );

//     displayUsers(filtered);
// });


//CALLBACK.
// function greet(name, callback) {
//   console.log("hello" + name);
//   callback();
// }
// greet("Indresh", function () {
//   console.log("Welcome");
// });


//CALLBACK HELL.
// function task() {
//   setTimeout(() => {
//     console.log("Step 1 done.");
//     setTimeout(() => {
//       console.log("Step 2 done.");
//       setTimeout(() => {
//         console.log("Step 3 done.");
//         setTimeout(() => {
//           console.log("Step 4 done.");
//           setTimeout(() => {
//             console.log("Step 5 done.");
//           },1000);
//         },1000);
//       }, 1000);
//     }, 1000);
//   }, 1000);
// }
// task();


// function loginUser(username, callback)
// {
//     setTimeout(()=>{
//         console.log("User logged in");
//         callback({userId: 1, userName: "Indresh"});
//     },1000);
// }

// function getUserDetails(user, callback) {
//     setTimeout(() => {
//         console.log("Fetched user details");
//         callback({ name: user.userName, id: user.userId });
//     }, 1000);
// }

// function getUserPosts(user, callback) {
//     setTimeout(() => {
//         console.log("Fetched posts");
//         callback(["Post1", "Post2"]);
//     }, 1000);
// }

// //callback hell.
// loginUser("Indresh", function(user){
//     getUserDetails(user, function(details){
//         console.log("Name:"+user.userName +" "+"UserId: "+user.userId)
//         getUserPosts(details, function(posts){
//             console.log("Posts:",posts);
//         });
//     });
// });

//++++++++++ PROMISES +++++++++++++++++++++

// let promise = new Promise(function(resolve, reject){
//     let success = true;
//     if(success)
//     {
//         resolve("Task Completed");
//     }
//     else
//     {
//         reject("Task Failed");
//     }
// });
// console.log(promise);
// promise.then(function(result){
//     console.log(result);
// })
// .catch(function(error){
//     console.log(error);
// });


// function checkNumber(num)
// {
//     return new Promise((resolve, reject)=>{
//         if(num > 10)
//         {
//             resolve("Number is greater than 10");
//         }
//         else
//         {
//             reject("Number is less than 10");
//         }
//     });
// }
// checkNumber(11).then(function(result){
//     console.log(result);
// })
// .catch(function(error){
//     console.log(error);
// })



// function loginUser() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("User logged in");
//             resolve({ userId: 1, userName: "Indresh" });
//         }, 1000);
//     });
// }

// function getUserDetails(user) {
//     return new Promise(resolve => {
//         setTimeout(() => {
//             console.log("User details fetched");
//             resolve({ name: user.userName, id: user.userId });
//         }, 1000);
//     });
// }

// function getPosts(user) {
//     return new Promise(resolve => {
//         setTimeout(() => {
//             console.log("Posts fetched");
//             resolve(["Post1", "Post2"]);
//         }, 1000);
//     });
// }

// loginUser()
//     .then(getUserDetails)
//     .then(user => {
//         console.log("User:", user.name, user.id);
//         return user; // 🔥 IMPORTANT: pass data to next then
//     })
//     .then(getPosts)
//     .then(posts => console.log(posts))
//     .catch(err => console.log(err));


// Promise.all([
//     Promise.resolve("Task1"),
//     Promise.resolve("Task2")
// ])
// .then(results => console.log(results));

// Promise.race([
//     new Promise(res => setTimeout(() => res("Fast"), 5000)),
//     new Promise(res => setTimeout(() => res("Slow"), 1000))
// ])
// .then(result => console.log(result));


// fetch("https://jsonplaceholder.typicode.com/users")
//     .then(response => response.json())
//     .then(data => console.log(data))
//     .catch(error => console.log(error));


// fetch("https://jsonplaceholder.typicode.com/users")
// .then(res => res.json())
// .then(users => {
//     let output = "";
//     users.forEach(user => {
//         output += `<li>${user.name}</li>`;
//     });
//     document.getElementById("list").innerHTML = output;
// })
// .catch(err => console.log(err));


// document.getElementById("btn").addEventListener("click", function(){
//     fetch("https://jsonplaceholder.typicode.com/posts")
//     .then(res => res.json())
//     .then(posts => {
//         let output = "";
//         posts.slice(0, 5).forEach(post => {
//             output += `<li>${post.title}</li>`;
//         });
//         document.getElementById("list").innerHTML = output;
//     });
// });


// fetch("https://jsonplaceholder.typicode.com/posts",{
//     method: "POST",
//     headers: {
//         "Content-Type": "application/json"
//     },
//     body: JSON.stringify({
//         title: "Hello",
//         body: "world"
//     })
// })
// .then(res => res.json())
// .then(data => console.log(data));



// function getData()
// {
//     return new Promise(resolve => {
//         setTimeout(()=>{
//             resolve("Data Received");
//         },2000);
//     });
// }
// async function fetchData() {
//     let result = await getData();
//     console.log(result);
// }
// fetchData();


// async function getUsers() {
//     try {
//         let res = await fetch("https://jsonplaceholder.typicode.com/users");
//         if(!res.ok)
//         {
//             throw new Error("Failed Request");
//         }
//         let users = await res.json();
//         console.log(users);
//     } catch (error) {
//         console.log(error);
//     }
// }
// getUsers();

// function loginUser() {
//     return new Promise(resolve => {
//         setTimeout(() => {
//             console.log("Logged in");
//             resolve({ id: 1 });
//         }, 1000);
//     });
// }

// function getProfile(user) {
//     return new Promise(resolve => {
//         setTimeout(() => {
//             console.log("Profile loaded");
//             resolve({ name: "Indresh", id: user.id }); 
//         }, 1000);
//     });
// }

// function getPosts(user) {
//     return new Promise(resolve => {
//         setTimeout(() => {
//             console.log("Posts loaded");
//             resolve(["Post1", "Post2"]);
//         }, 1000);
//     });
// }

// async function loadApp() {
//     try {
//         let user = await loginUser();
//         let profile = await getProfile(user);
//         let posts = await getPosts(user);

//         console.log("Name:", profile.name);
//         console.log("ID:", profile.id);
//         console.log("Posts:", posts);

//     } catch (err) {
//         console.log(err);
//     }
// }

// loadApp();



// try
// {
//     let a = 10;
//     let b = a + c;
// }
// catch(err)
// {
//     console.log("Error occurred: "+err.message);
// }

// function checkAge(age)
// {
//     if(age<18)
//     {
//         throw new Error("Not allowed");
//     }
//     return "Access granted";
// }
// try {
//     console.log(checkAge(15));
// } catch (error) {
//     console.log(error.message);
// }


// async function fetchData()
// {
//     try
//     {
//         let res = await fetch("https://placeholder.com");
//         if(!res.ok)
//         {
//             throw new Error("API Error");
//         }
//         let data = await res.json();
//         console.log(data);
//     }
//     catch(err)
//     {
//         console.log("Error: ",err.message);
//     }
// }
// fetchData();


// async function loadUsers() {
//     try {
//         let res = await fetch("https://jsonplaceholder.typicode.com/users");

//         if (!res.ok) {
//             throw new Error("Failed to load users");
//         }

//         let users = await res.json();
//         console.log(users);

//     } catch (err) {
//         console.log("Error:", err.message);
//     }
// }
// loadUsers();



// Without Destructuring ❌
// let user = {
//     name: "Indresh",
//     age: 23
// };

// let name = user.name;
// let age = user.age;

// console.log(name, age);


// With Destructuring ✅
// let user1 = {
//     name_: "Indresh",
//     age_: 24
// };

// let { name_, age_ } = user1;

// console.log(name_, age_);


// let student = {
//     name1: "Rahul",
//     marks: 90
// };

// let { name1:studentName, marks } = student;

// console.log(studentName, marks);


// let arr = [10, 20, 30];

// let [a, b, c] = arr;

// console.log(a, b, c);

// let [x, , z] = arr;

// console.log(x, z);


// let [p = 5, q = 10] = [];

// console.log(p, q);


// Nested Destructuring

// let users = {
//     name: "Indresh",
//     address: {
//         city: "Bangalore"
//     }
// };

// let { address: { city } } = users;

// console.log(city);


// function printUser({ name, age }) {
//     console.log(name, age);
// }

// printUser({ name: "Indresh", age: 23 });

//Spead Operator 
// let arr1 = [1, 2, 3];
// let arr2 = [...arr1];

// console.log(arr2);


// let a = [1, 2];
// let b = [3, 4];

// let result = [...a, ...b];

// console.log(result);


// let arr = [1, 2];

// let newArr = [...arr, 3, 4];
// console.log(newArr);

// let user = { name: "Indresh" };

// let newUser = { ...user, age: 23 };

// console.log(newUser);

// let obj = { name: "Indresh", age:25 };

// let updated = { ...obj, name: "Rahul" };
// console.log(updated);



//Rest Operator.

function sum(...numbers) {
    return numbers.reduce((a, b) => a + b);
}

console.log(sum(1, 2, 3, 4));

let arr = [1, 2, 3, 4];
console.log(arr);
let [a, b, ...rest] = arr;

console.log(rest);


let user = { name: "Indresh", age: 23, city: "Bangalore" };

let { name, ...res } = user;

console.log(res);



// | Symbol | Meaning       |
// | ------ | ------------- |
// | `\d`   | digit         |
// | `\w`   | word          |
// | `.`    | any character |
// | `^`    | start         |
// | `$`    | end           |
// | `+`    | one or more   |
// | `*`    | zero or more  |
