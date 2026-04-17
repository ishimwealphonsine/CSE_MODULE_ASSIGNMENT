// NUMBER 5
// Validation that cleanSupplierName meets these rules:

if (
  cleanSupplierName.length >= 2 &&
  cleanSupplierName !== ""
) {
  console.log("Valid supplier name");
} else {
  console.log("Invalid supplier name");
}


// NUMBER 6--------------------
let phoneNumber = "0750629696";

// Converts to string (when number is passed)
let phoneStr = phoneNumber.toString();

if (
  (phoneStr.startsWith("07") && phoneStr.length === 10) ||
  (phoneStr.startsWith("256") && phoneStr.length === 12)
) {
  console.log("Valid Ugandan phone number");
} else {
  console.log("Invalid phone number");
}


// NUMBER 7
let productDescription = " iron sheets - box of 20 ";

// Trims whitespace
let trimmedDesc = productDescription.trim();

// Converts to uppercase
let upperDesc = trimmedDesc.toUpperCase();

// Replaces — with :
let finalPdtDesc = upperDesc.replace("—", ":");

// Logs result
console.log(finalPdtDesc);



// NUMBER 8
const category = "ROOFING";
const itemId = 204;
const branchCode = "KLA";

// use of template literals 
let stockCode = `NYD-${category}-${branchCode}-${itemId}`;

// Log result
console.log(stockCode);