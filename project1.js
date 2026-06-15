// 1. Addition of Two Numbers
let a = 10;
let b = 5;
console.log("Addition =", a + b);


// 2. Subtraction of Two Numbers
console.log("Subtraction =", a - b);


// 3. Multiplication of Two Numbers
console.log("Multiplication =", a * b);


// 4. Division of Two Numbers
console.log("Division =", a / b);


// 5. Find Remainder Using Modulus Operator
console.log("Remainder =", a % b);


// 6. Calculate Simple Interest
let principal = 10000;
let rate = 5;
let time = 2;

let simpleInterest = (principal * rate * time) / 100;
console.log("Simple Interest =", simpleInterest);


// 7. Calculate Compound Interest
let amount = principal * Math.pow((1 + rate / 100), time);
let compoundInterest = amount - principal;

console.log("Compound Interest =", compoundInterest);


// 8. Find Area of a Circle
let radius = 7;
let areaCircle = Math.PI * radius * radius;

console.log("Area of Circle =", areaCircle);


// 9. Calculate Circumference of a Circle
let circumference = 2 * Math.PI * radius;

console.log("Circumference =", circumference);


// 10. Find Area of a Rectangle
let length = 10;
let width = 5;

let rectangleArea = length * width;

console.log("Area of Rectangle =", rectangleArea);


// 11. Calculate Perimeter of a Rectangle
let perimeter = 2 * (length + width);

console.log("Perimeter of Rectangle =", perimeter);


// 12. Find Area of a Triangle
let base = 10;
let height = 5;

let triangleArea = 0.5 * base * height;

console.log("Area of Triangle =", triangleArea);


// 13. Convert Celsius into Fahrenheit
let celsius = 30;

let fahrenheit = (celsius * 9 / 5) + 32;

console.log("Fahrenheit =", fahrenheit);


// 14. Convert Fahrenheit into Celsius
let f = 86;

let c = (f - 32) * 5 / 9;

console.log("Celsius =", c);


// 15. Calculate Employee Salary
let basicSalary = 20000;
let hra = 5000;
let da = 3000;

let totalSalary = basicSalary + hra + da;

console.log("Total Salary =", totalSalary);


// 16. Calculate Electricity Bill
let units = 150;
let electricityRate = 7;

let bill = units * electricityRate;

console.log("Electricity Bill =", bill);


// 17. Find Percentage
let obtainedMarks = 450;
let totalMarks = 500;

let percentage = (obtainedMarks / totalMarks) * 100;

console.log("Percentage =", percentage + "%");


// 18. Calculate Average of Multiple Numbers
let n1 = 10;
let n2 = 20;
let n3 = 30;

let average = (n1 + n2 + n3) / 3;

console.log("Average =", average);


// 19. Swap Two Numbers Using Third Variable
let x = 10;
let y = 20;
let temp;

console.log("Before Swap:");
console.log("x =", x);
console.log("y =", y);

temp = x;
x = y;
y = temp;

console.log("After Swap:");
console.log("x =", x);
console.log("y =", y);


// 20. Convert Kilometers into Meters
let kilometer = 5;

let meter = kilometer * 1000;

console.log("Meters =", meter);

