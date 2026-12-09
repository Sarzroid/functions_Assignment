

const balance = 5000;
const amount = 1500;

function transferFee(amount) {
  if (amount <= 5000) {
    return 10;
  } else if (amount <= 50000) {
    return 25;
  } else {
    return 50;
  }
}

function totalDebit(amount) {
  const fee = transferFee(amount);
  return amount + fee;
}

const totalToDeduct = totalDebit(amount);

if (balance >= totalToDeduct) {
  console.log("Transfer successful");
  console.log(`Amount: ₦${amount}, Fee: ₦${transferFee(amount)}, Total Deducted: ₦${totalToDeduct}`);
} else {
  console.log("Insufficient funds");
}