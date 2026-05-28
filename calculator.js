const userInput = require('readline-sync');

function absValuePrintAndCalc(inputAbsValue) {
    inputAbsValue = userInput.question("Enter the number you would like to find the absolute value of: ");
    let absValue = Math.abs(inputAbsValue);
    console.log(absValue);
}

function powerPrintAndCalc(inputPower) {
    inputPower = userInput.question("Enter the base raised to a specific power (seperated by a comma): ");
    let power = Math.pow(...inputPower.split(","));
    console.log(power);
}

function squareRootPrintAndCalc(inputSqareRoot) {
    inputSqareRoot = userInput.question("Enter the number you would like to find the square root of: ");
    let squareRoot = Math.sqrt(inputSqareRoot);
    console.log(squareRoot);
}

function maxAndMinPrintAndCalc(inputMaxAndMin) {
    inputMaxAndMin = userInput.question("Enter the numbers you would like to find the maximum and minimum of (seperated by commas): ");
    let max = Math.max(...inputMaxAndMin.split(","));
    let min = Math.min(...inputMaxAndMin.split(","));
    console.log("Max: " + max + "\nMin: " + min);
}

function rngPrintAndCalc(inputRNG) {
    inputRNG = userInput.question("Enter the 2 numbers you would like to generate a random integer between (minimum followed by maximum seperated by commas): ");
    let max = Math.max(...inputRNG.split(","));
    let min = Math.min(...inputRNG.split(","));
    let range = max - min;
    let randomNumber = Math.floor(Math.random()*range) + min;
    console.log(randomNumber);
}

function customRoundingPrintAndCalc(inputCustomRounding) {
    inputCustomRounding = userInput.question("Enter the number you would like to round: ");
    let decimalPlaces = userInput.question("Enter the number of decimal places to round this number to: ");
    let factorOfTen = Math.pow(10,decimalPlaces);
    let roundedNumber = Math.round(inputCustomRounding * factorOfTen) / factorOfTen;
    console.log(roundedNumber);
}

let calculationSelection = userInput.questionInt("\nWhich calculation would you like to run?\n1 = Absolute Value\n2 = Power Calculation\n3 = Square Root Finder\n4 = Maximum and Minimum Finder\n5 = Random Number Generator\n6 = Custom Rounding\n ");

if (calculationSelection === 1) {
    absValuePrintAndCalc();
    //Output for -45.67 is 45.67
}
else if (calculationSelection === 2) {
    powerPrintAndCalc();
    //Output for 5 to the power of 3 is 125
}
else if (calculationSelection === 3) {
    squareRootPrintAndCalc();
    //Output for 144 is 12
}
else if (calculationSelection === 4) {
    maxAndMinPrintAndCalc();
    //Output for 3, 78, -12, 0.5, 27 is Max:78 Min -12
}
else if (calculationSelection === 5) {
    rngPrintAndCalc();
    //Output for 1 and 50 is 47 
}
else if (calculationSelection === 6) {
    customRoundingPrintAndCalc();
    //Output for 23.67891 to 2 decimal places is 23.68
}

// node calculator.js