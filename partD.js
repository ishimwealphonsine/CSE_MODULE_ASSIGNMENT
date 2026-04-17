// NUMBER 12
function calculateSaleAmount(quantityInUnits, pricePerUnit) {
  if (
    typeof quantityInUnits !== "number" ||
    typeof pricePerUnit !== "number" ||
    quantityInUnits < 0 ||
    pricePerUnit < 0
  ) {
    return "Invalid input";
  }

  return quantityInUnits * pricePerUnit;
}
// console.log(calculateSaleAmount("a", 2000));


// NUMBER 13
const validateNIN = (nin) => {
  if (nin && nin.length === 14) {
    return true;
  }
  return false;
};
// console.log(validateNIN(""));


// NUMBER 14
function getUserPermissions(role) {
  switch (role) {
    case "Store Manager":
      return "stock_and_pricing";
    case "Sales Attendant":
      return "sales_and_receipts";
    case "Accounts/Admin":
      return "full_reports";
    default:
      return "unauthorized";
  }
}


// NUMBER 15
function createSaleRecord(itemName, quantity, buyerContact, amountPaid) {
  return {
    receiptId: Math.floor(Math.random() * 9000) + 1000,
    itemName: itemName,
    quantityInUnits: quantity,
    buyerContact: buyerContact,
    amountPaid: amountPaid,
    saleDate: new Date(),
    isCredit: false
  };
}


let sale = createSaleRecord("Iron Sheets", 10, "0750629696", 450000);

// adding branch prpoerty
sale.branch = "Kampala Main";
// console.log(sale1);

// dueDate property
sale['dueDate'];

// loging the property names
console.log(Object.keys(sale));




// NUMBER 16
let weeklyDeposits = [100000, 150000, 120000, 130000, 110000, 140000, 160000];

let total = 0;

for (let i = 0; i < weeklyDeposits.length; i++) {
  total += weeklyDeposits[i];
}

let average = total / weeklyDeposits.length;

console.log("Total deposits:", total);
console.log("Average daily deposit:", average);


let sales = [
  createSaleRecord("Iron Sheets", 10, "0701234567", 450000),
  createSaleRecord("Cement Bags", 5, "256706754987", 200000),
  createSaleRecord("Steel Rods", 8, "0709876543", 300000),
  createSaleRecord("Paint", 2, "256789456123", 80000),
  createSaleRecord("Pipes", 6, "0701112223", 150000)
];

let creditCount = 0;

for (let sale of sales) {
  if (!sale.isCredit) {
    continue;
  }
  creditCount++;
}

console.log(`Total credit sales: ${creditCount}`);


let inventory = [
  { itemName: "Iron Sheets", quantity: 20 },
  { itemName: "Cement Bags", quantity: 0 },
  { itemName: "Steel Rods", quantity: 15 }
];

for (let i = 0; i < inventory.length; i++) {
  if (inventory[i].quantity === 0) {
    console.log(`Alert: ${inventory[i].itemName} is out of stock`);
  }
}