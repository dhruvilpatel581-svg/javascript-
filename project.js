// Factorial Number

let num1 = 5;
let factorial = 1;

for (let i = 1; i <= num1; i++) {
    factorial = factorial * i;
}

console.log("Factorial of", num1, "is", factorial);


// Armstrong Number

let num2 = 153;
let originalNum = num2;
let sum = 0;

while (num2 > 0) {
    let digit = num2 % 10;
    sum = sum + (digit * digit * digit);
    num2 = Math.floor(num2 / 10);
}

if (sum === originalNum) {
    console.log(originalNum + " is an Armstrong Number");
} else {
    console.log(originalNum + " is not an Armstrong Number");
}


// Palindrome Number

let num3 = 121;
let original = num3;
let reverse = 0;

while (num3 > 0) {
    let digit = num3 % 10;
    reverse = reverse * 10 + digit;
    num3 = Math.floor(num3 / 10);
}

if (original === reverse) {
    console.log(original + " is a Palindrome Number");
} else {
    console.log(original + " is not a Palindrome Number");
}


// Fibonacci Series

let n = 10;
let first = 0;
let second = 1;

console.log("Fibonacci Series:");

for (let i = 1; i <= n; i++) {
    console.log(first);

    let next = first + second;
    first = second;
    second = next;
}


// Count Number of Digits

let num4 = 12345;
let count = 0;

while (num4 > 0) {
    count++;
    num4 = Math.floor(num4 / 10);
}

console.log("Total Digits =", count);


// Sum of First and Last Digit

let num5 = 12345;
let lastDigit = num5 % 10;
let firstDigit = num5;

while (firstDigit >= 10) {
    firstDigit = Math.floor(firstDigit / 10);
}

let total = firstDigit + lastDigit;

console.log("Sum of First and Last Digit =", total);