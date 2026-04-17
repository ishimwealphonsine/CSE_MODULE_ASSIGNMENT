// number 1-----------------
const storeName = "NYONDO General Hardware LTD";
const minimumStockLevel = 50;

let isStoreOpen = true;
let currentManagerName;
const closedDepartments = null;


// number 2-----------------
let typeOfStoreName = typeof storeName;
let typeOfMinimumStockLevel = typeof minimumStockLevel;
let typeOfIsStoreOpen = typeof isStoreOpen;
let typeOfCurrentManagerName = typeof currentManagerName;
let typeOfClosedDepartments = typeof closedDepartments;

console.log(`StoreName is of type: ${typeOfStoreName}`);
console.log(`MinimumStockLevel is of type: ${typeOfMinimumStockLevel}`);
console.log(`IsStoreOpen is of type: ${typeOfIsStoreOpen}`);
console.log(`CurrentManagerName is of type: ${typeOfCurrentManagerName}`);
console.log(`ClosedDepartments is of type: ${typeOfClosedDepartments}`);

// number 3------------------
/**
 * We use const when a variable will not be reassigned after the declaration. This helps accidential changes and makes the code more predictable. Now like the storeName cannot be changed again.
 * 
 * We use let when a variable may change or be assigned later, such as user input or dynamic values like manager name.
 */

// number 4-----------------
let supplierInput = " john HARDWARE ";

// Removes leading and trailing whitespace
let trimmedName = supplierInput.trim();

// Converts to lowercase first
let lowerCaseName = trimmedName.toLowerCase();

// Convert to Title Case
let cleanSupplierName = lowerCaseName
  .split(" ")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");

// Log result using template literal
console.log(`Supplier Name: ${cleanSupplierName}`);


