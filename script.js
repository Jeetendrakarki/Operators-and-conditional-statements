let a = 5;
let b = 10;

console.log("a+b=", a + b);
console.log("a-b=", a - b);
console.log("a*b=", a * b);
console.log("a/b=", a / b);
console.log("a**b=", a ** b);
console.log("a++=", ++a);
// a value is gone to 6 now due to pre-increment
console.log("a--=", a--);
console.log("a--=", a--);

// for logical operators

let c = 5;
let d = 9;

let cond1 = c < d; //true
let cond2 = d > c; //true

console.log("cond1 && cond2=", cond1 && cond2);
console.log("cond1 || cond2=", cond1 || cond2);
console.log("!cond1=", !cond1);

// conditional statement

// If statement

let age = 18;

if (age <= 16) {
  console.log("you can vote");
}
if (age > 16) {
  console.log("You cannot vote");
}

let mode = "dark";
let color;

if (mode === "dark") {
  color = "dark";
}
if (mode === "light") {
  color = "white";
}

console.log(color);

// if-else statement

if (mode === "dark") {
  color = "dark";
} else {
  color = "White color";
}
console.log(color);

// Checking if the number is odd or even

let num = 11;

if (num % 2 == 0) {
  console.log("The reminder when divided by 2 is 0, so its even number");
} else {
  console.log("The reminder when divided by 2 is not zero, its a odd number");
}

// else-if statement

// let mode = "dark";
// let color;

if (mode === "dark") {
  color = "dark";
} else if (mode === "pink") {
  color = "Pink";
} else if (mode === "white") {
  color = "white";
} else {
  console.log("color didn't match");
}
console.log(color);

// Ternary operators

// Syntax:  age<18? true: false;

let count = 20;

let final = count <= 20 ? "yes num is less then or equal to 20" : "No";

console.log(final);

// practise questions

// Get a user to input a number using prompt () and check if the number is multiple of 5 or not

// let userNumber = prompt(" Enter the number");

// if (userNumber % 5 === 0) {
//   console.log("The number is multiple of 5");
// } else {
//   console.log("The number isn't multiple of 5");
// }

// write a code which can give gardes to students according to their marks

let marks;

marks = prompt("Enter the marks you obtained");

if (marks >= 80 && marks <= 100) {
  console.log("Grade A");
}

else if (marks >= 70 && marks <= 89) {
  console.log("Grade B");
}

else if (marks >= 60 && marks <= 69) {
  console.log("Grade C");
}

else if (marks >= 50 && marks <= 59) {
  console.log("Grade D");
}

else if (marks >= 0 && marks <= 49) {
  console.log("Grade F");
} else {
  console.log("Please enter your correct marks");
}
