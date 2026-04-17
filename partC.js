// NUMBER 9
// Given variables
let userRole = "Sales Attendant";
let quantityOrdered = 30;
let sellingPriceUgx = "45000";
let costPriceUgx = 38000;

// Rule 1: Role validation (must stop evaluation if failed)
if (userRole === "Sales Attendant") {
  console.log("Error: Unauthorized role. Cannot register stock.");
}

// Rule 2: Minimum quantity check
else if (quantityOrdered < 10) {
  console.log("Error: Minimum order quantity is 10 units.");
}

// Rule 3: Selling price must be greater than cost price
else if (Number(sellingPriceUgx) < costPriceUgx) {
  console.log("Error: Selling price must be greater than cost price.");
}

// If all rules pass
else {
  console.log("Stock registered successfully.");
}

// NUMBER 10
// Check Rule 2 and Rule 3 together
let isStockValid =
  quantityOrdered >= 10 && Number(sellingPriceUgx) > costPriceUgx;

console.log(
  isStockValid ? "Stock entry valid" : "Stock entry invalid"
);


// NUMBER 11
let hardwareStock = [
  "Iron Sheets",
  "Cement Bags",
  "Steel Rods",
  "Paint (20L)",
  "PVC Pipes"
];

// Adding "Binding Wire"
hardwareStock.push("Binding Wire");

// Removing first item
hardwareStock.shift();

// Check if "Cement Bags" exists
let hasCement = hardwareStock.includes("Cement Bags");
console.log("Cement Bags exists:", hasCement);

// Logging final array and length
console.log("Final Stock:", hardwareStock);
console.log("Stock Count:", hardwareStock.length);

let branchStock = ["Nails", "Bolts"];

let allStock = hardwareStock.concat(branchStock);

console.log("All Stock:", allStock);
