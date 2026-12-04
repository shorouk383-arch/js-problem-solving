/*

/* ************************************************************
 * QUESTION 1: Personalized Greeting
 ************************************************************
const name = prompt("Enter your name:");
const age = Number(prompt("Enter your age:"));

if (name !== null && Number.isFinite(age) && age >= 0) {
    const currentYear = new Date().getFullYear();
    const birthYear = currentYear - age;
    console.log(`Hello ${name}! You are ${age} years old and you were born around ${birthYear}.`);
} else {
    console.log("Please enter a valid name and age.");
}
 ************************************************************ */

/* ************************************************************
 * QUESTION 2: Currency Converter
 ************************************************************
const egp = Number(prompt("Enter amount in EGP:"));

if (Number.isFinite(egp) && egp >= 0) {
    const usd = egp / 47.22;
    const eur = egp / 54.35;
    const gbp = egp / 61.95;

    console.log(
        `${egp} EGP = $${usd.toFixed(2)} USD, €${eur.toFixed(2)} EUR, £${gbp.toFixed(2)} GBP`
    );
} else {
    console.log("Please enter a valid amount.");
}
 ************************************************************ */

/* ************************************************************
 * QUESTION 3: Even or Odd Checker
 ************************************************************
const number = Number(prompt("Enter a number:"));

if (Number.isInteger(number)) {
    if (number % 2 === 0) {
        console.log(`${number} is an even number`);
    } else {
        console.log(`${number} is an odd number`);
    }
} else {
    console.log("Please enter a valid integer.");
}
 ************************************************************ */

/* ************************************************************
 * QUESTION 4: Time of Day Greeting
 ************************************************************
let hour = 14; // Change this value to any number from 0 to 23.

if (hour >= 0 && hour <= 11) {
    console.log("Good morning!");
} else if (hour >= 12 && hour <= 17) {
    console.log("Good afternoon!");
} else if (hour >= 18 && hour <= 23) {
    console.log("Good evening!");
} else {
    console.log("Invalid hour. Enter a number from 0 to 23.");
}
 ************************************************************ */

/* ************************************************************
 * QUESTION 5: Average Score Calculator
 ************************************************************
const score1 = Number(prompt("Enter the first subject score:"));
const score2 = Number(prompt("Enter the second subject score:"));
const score3 = Number(prompt("Enter the third subject score:"));

if ([score1, score2, score3].every(score => Number.isFinite(score) && score >= 0 && score <= 100)) {
    const average = (score1 + score2 + score3) / 3;
    const status = average >= 50 ? "Pass" : "Fail";

    console.log(`Average: ${average.toFixed(2)}, Status: ${status}`);
} else {
    console.log("Please enter three valid scores between 0 and 100.");
}
 ************************************************************ */

/* ************************************************************
 * QUESTION 6: Simple Calculator
 ************************************************************
const num1 = Number(prompt("Enter the first number:"));
const operator = prompt("Enter an operator (+, -, *, /):");
const num2 = Number(prompt("Enter the second number:"));
let result;

if (Number.isFinite(num1) && Number.isFinite(num2)) {
    switch (operator) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            if (num2 === 0) {
                console.log("Cannot divide by zero.");
                break;
            }
            result = num1 / num2;
            break;
        default:
            console.log("Invalid operator.");
    }

    if (result !== undefined) {
        console.log(`${num1} ${operator} ${num2} = ${result}`);
    }
} else {
    console.log("Please enter valid numbers.");
}
 ************************************************************ */

/* ************************************************************
 * QUESTION 7: Multiplication Table
 ************************************************************
const num = Number(prompt("Enter a number:"));

if (Number.isFinite(num)) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${num} x ${i} = ${num * i}`);
    }
} else {
    console.log("Please enter a valid number.");
}
 ************************************************************ */

/* ************************************************************
 * QUESTION 8: Even Numbers Printer
 ************************************************************
for (let number = 2; number <= 10; number += 2) {
    console.log(number);
}
 ************************************************************ */

/* ************************************************************
 * QUESTION 9: Factorial Calculator
 ************************************************************
let factorial = 1;

for (let i = 5; i >= 1; i--) {
    factorial *= i;
}

console.log(factorial); // 120
 ************************************************************ */

/* ************************************************************
 * QUESTION 10: Smallest Integer Finder
 ************************************************************
let n = 1;

while (n * n <= 50) {
    n++;
}

console.log(n); // 8
 ************************************************************ */

/* ************************************************************
 * QUESTION 11: Value Swapper
 ************************************************************
let num1 = Number(prompt("Enter the first number:"));
let num2 = Number(prompt("Enter the second number:"));

if (Number.isFinite(num1) && Number.isFinite(num2)) {
    // Swap using addition and subtraction, without a third variable.
    num1 = num1 + num2;
    num2 = num1 - num2;
    num1 = num1 - num2;

    console.log(`After Swapping: num1=${num1}, num2=${num2}`);
} else {
    console.log("Please enter two valid numbers.");
}
 ************************************************************ */

/* ************************************************************
 * QUESTION 12: Movie Access Checker
 ************************************************************
const age = Number(prompt("Enter your age:"));
const ticketAnswer = prompt("Do you have a ticket? (yes/no):");
const hasTicket = ticketAnswer !== null && ticketAnswer.trim().toLowerCase() === "yes";

if (Number.isFinite(age) && age >= 0) {
    const accessGranted = age >= 18 || hasTicket;
    console.log(`Access granted: ${accessGranted}`);
} else {
    console.log("Please enter a valid age.");
}
 ************************************************************ */

/* ************************************************************
 * QUESTION 13: Largest Number Finder
 ************************************************************
const a = Number(prompt("Enter the first number:"));
const b = Number(prompt("Enter the second number:"));
const c = Number(prompt("Enter the third number:"));
let largest;

if ([a, b, c].every(Number.isFinite)) {
    // Nested if statements, as requested in the exercise.
    if (a >= b) {
        if (a >= c) {
            largest = a;
        } else {
            largest = c;
        }
    } else {
        if (b >= c) {
            largest = b;
        } else {
            largest = c;
        }
    }

    console.log(`Largest number is: ${largest}`);
} else {
    console.log("Please enter three valid numbers.");
}
 ************************************************************ */

/* ************************************************************
 * QUESTION 14: Salary Calculator
 ************************************************************
const hours = Number(prompt("Enter hours worked:"));
const rate = Number(prompt("Enter hourly rate:"));

if (Number.isFinite(hours) && Number.isFinite(rate) && hours >= 0 && rate >= 0) {
    const regularHours = Math.min(hours, 40);
    const overtimeHours = Math.max(hours - 40, 0);
    const regularPay = regularHours * rate;
    const overtimePay = overtimeHours * rate * 1.5;
    const total = regularPay + overtimePay;

    console.log(
        `Regular: $${regularPay}, Overtime: $${overtimePay}, Total: $${total}`
    );
} else {
    console.log("Please enter valid non-negative hours and rate.");
}
 ************************************************************ */

/* ************************************************************
 * QUESTION 15: BMI Calculator
 ************************************************************
const weight = Number(prompt("Enter your weight in kilograms:"));
const height = Number(prompt("Enter your height in meters:"));

if (Number.isFinite(weight) && Number.isFinite(height) && weight > 0 && height > 0) {
    const bmi = weight / (height * height);
    let category;

    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi < 25) {
        category = "Normal weight";
    } else if (bmi < 30) {
        category = "Overweight";
    } else {
        category = "Obese";
    }

    console.log(`BMI: ${bmi.toFixed(2)} - ${category}`);
} else {
    console.log("Please enter a valid positive weight and height.");
}
 ************************************************************ */

/* ************************************************************
 * QUESTION 16: Shopping Cart Total
 ************************************************************
const amount = Number(prompt("Enter the purchase amount:"));

if (Number.isFinite(amount) && amount >= 0) {
    const tax = amount * 0.10;
    const discount = amount > 100 ? amount * 0.05 : 0;
    const finalPrice = amount + tax - discount;
    const money = value => Number(value.toFixed(2));

    console.log(
        `Subtotal: $${money(amount)}, Tax: $${money(tax)}, Discount: $${money(discount)}, Final: $${money(finalPrice)}`
    );
} else {
    console.log("Please enter a valid purchase amount.");
}
 ************************************************************ */

/* ************************************************************
 * QUESTION 17: ATM Simulator
 ************************************************************
let currentBalance = Number(prompt("Enter your current balance:"));
const operation = prompt("Choose an operation: 1=Balance, 2=Withdraw, 3=Deposit:");

if (Number.isFinite(currentBalance) && currentBalance >= 0) {
    switch (operation) {
        case "1":
            console.log(`Your balance is: $${currentBalance}`);
            break;

        case "2": {
            const amount = Number(prompt("Enter amount to withdraw:"));
            if (!Number.isFinite(amount) || amount <= 0) {
                console.log("Please enter a valid positive amount.");
            } else if (amount > currentBalance) {
                console.log("Insufficient balance.");
            } else {
                currentBalance -= amount;
                console.log(`Withdrew $${amount}. New balance: $${currentBalance}`);
            }
            break;
        }

        case "3": {
            const amount = Number(prompt("Enter amount to deposit:"));
            if (!Number.isFinite(amount) || amount <= 0) {
                console.log("Please enter a valid positive amount.");
            } else {
                currentBalance += amount;
                console.log(`Deposited $${amount}. New balance: $${currentBalance}`);
            }
            break;
        }

        default:
            console.log("Invalid operation.");
    }
} else {
    console.log("Please enter a valid current balance.");
}
 ************************************************************ */

/* ************************************************************
 * QUESTION 18: FizzBuzz
 ************************************************************
const output = [];

for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        output.push("FizzBuzz");
    } else if (i % 3 === 0) {
        output.push("Fizz");
    } else if (i % 5 === 0) {
        output.push("Buzz");
    } else {
        output.push(i);
    }
}

console.log(output.join(" "));
 ************************************************************ */

/* ************************************************************
 * QUESTION 19: Star Pattern Printer
 ************************************************************
const rows = Number(prompt("Enter the number of rows:"));

if (Number.isInteger(rows) && rows > 0) {
    for (let i = 1; i <= rows; i++) {
        let line = "";

        for (let j = 1; j <= i; j++) {
            line += "*";
        }

        console.log(line);
    }
} else {
    console.log("Please enter a positive whole number of rows.");
}
 ************************************************************ */

/* ************************************************************
 * QUESTION 20: Sum of Digits
 ************************************************************
const input = prompt("Enter a whole number:");

if (input !== null && /^\d+$/.test(input.trim())) {
    const digits = input.trim();
    let sum = 0;

    for (let i = 0; i < digits.length; i++) {
        sum += Number(digits[i]);
    }

    console.log(`Sum of digits: ${sum}`);
} else {
    console.log("Please enter a non-negative whole number.");
}
 ************************************************************ */
