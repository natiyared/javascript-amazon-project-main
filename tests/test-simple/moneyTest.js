import { formatCurrency } from "../../scripts/utils/money.js";

console.log("test suite: formatCurrency");
console.log("converting cents to dollars...");
if (formatCurrency(2000) === "20.00") {
  console.log("formatCurrency test passed");
} else {
  console.error("formatCurrency test failed");
}
console.log("work with zero values...");
if (formatCurrency(0) === "0.00") {
  console.log("formatCurrency test passed");
} else {
  console.error("formatCurrency test failed");
}

console.log("work with decimal values...");
if (formatCurrency(2000.5) === "20.01") {
  console.log("formatCurrency test passed");
} else {
  console.error("formatCurrency test failed");
}

console.log("round upto the nearest cent...");
if (formatCurrency(2000.4) === "20.00") {
  console.log("formatCurrency test passed");
} else {
  console.error("formatCurrency test failed");
}
