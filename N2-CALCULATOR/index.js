// Name: MARIGMEN, MARIPHIL A.
// Section: IV-BSIT-C
// Activity: N2

const operations = require("./operations");
const formatResult = require("./formatter");
const os = require("os");

const operation = process.argv[2];
const num1 = parseFloat(process.argv[3]);
const num2 = parseFloat(process.argv[4]);

let result;
let symbol;

switch (operation) {
    case "add":
        result = operations.add(num1, num2);
        symbol = "+";
        break;

    case "subtract":
        result = operations.subtract(num1, num2);
        symbol = "-";
        break;

    case "multiply":
        result = operations.multiply(num1, num2);
        symbol = "*";
        break;

    case "divide":
        result = operations.divide(num1, num2);
        symbol = "/";
        break;

    case "average":
        result = operations.average(num1, num2);
        symbol = "avg";
        break;

    default:
        console.log("Error: Unknown operation.");
        process.exit();
}

console.log(formatResult(num1, symbol, num2, result));
console.log("Computer Name:", os.hostname());